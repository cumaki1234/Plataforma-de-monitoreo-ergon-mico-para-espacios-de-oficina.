from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models import Medicion, TokenFCM
from app.schemas import MedicionSchema
from app.utils.notificaciones import enviar_notificacion_a_todos
import os
from flask import send_from_directory
import cloudinary
import cloudinary.uploader
from app.models import ConfiguracionPuesto


from datetime import datetime, timedelta


lili_bp = Blueprint("lili", __name__)


def riesgo_sostenido(score_minimo=5, horas=1.2):
    ahora = datetime.utcnow()
    desde = ahora - timedelta(hours=horas)

    mediciones = (
        Medicion.query
        .filter(Medicion.timestamp >= desde)
        .order_by(Medicion.timestamp.asc())
        .all()
    )

    if not mediciones:
        return False

    for m in mediciones:
        if m.score_rosa < score_minimo:
            return False

    return True






BASE_DIR = os.path.join(os.getcwd(), "mediciones")
os.makedirs(BASE_DIR, exist_ok=True)  # crea la carpeta si no existe




@lili_bp.route("/configuracion_puesto", methods=["GET"])
def obtener_configuracion_puesto():
    cfg = ConfiguracionPuesto.query.order_by(
        ConfiguracionPuesto.id.desc()
    ).first()

    if not cfg:
        return jsonify({}), 200

    return jsonify(cfg.to_dict()), 200



def calcular_rosa_cuestionario(cfg: ConfiguracionPuesto):

    score = 1  # base mínima del ROSA

    # --- TIEMPO DE USO ---
    score += cfg.tiempo_uso_perifericos  # puede ser +1, 0, -1

    # --- BLOQUE A-1 ---
    score += cfg.espacio_insuficiente_piernas
    score += cfg.silla_altura_no_regulable

    # --- BLOQUE A-2 ---
    score += cfg.silla_profundidad_no_regulable

    # --- BLOQUE A-3 ---
    score += cfg.reposabrazos_bordes_duros
    score += cfg.reposabrazos_demasiado_anchos

    # --- BLOQUE A-4 ---
    score += cfg.reposabrazos_no_regulables
    score += cfg.hombros_encogidos_superficie_alta
    score += cfg.respaldo_no_regulable

    # --- BLOQUE B-1 ---
    score += cfg.sujecion_cuello_hombro * 2
    score += cfg.telefono_sin_manos_libres

    # --- BLOQUE B-2 ---
    score += cfg.distancia_mayor_75cm
    score += cfg.giro_cuello
    score += cfg.pantalla_sin_portadocumentos
    score += cfg.pantalla_con_reflejos

    # --- BLOQUE C-1 ---
    score += cfg.raton_pequeno_pinza
    score += cfg.raton_teclado_diferentes_alturas * 2
    score += cfg.raton_reposamunecas_duro

    # --- BLOQUE C-2 ---
    score += cfg.teclado_elevado_hombros_encogidos
    score += cfg.alcance_cabeza
    score += cfg.teclado_bandeja_no_ajustable

    # NORMALIZACIÓN ROSA
    score = max(1, min(score, 10))

    return score

# ================================================================
# 1. RECIBIR MEDICIONES (POST) → desde Raspberry
# ================================================================
@lili_bp.route("/mediciones", methods=["POST"])
def crear_medicion():
    data = request.form  # datos enviados junto con multipart/form-data

    # ------------------------------------------------------------
    # PROCESAMIENTO DE IMAGEN (OPCIONAL)
    # ------------------------------------------------------------
    imagen = request.files.get("imagen")
    imagen_url = None

    if imagen:
        try:
            upload = cloudinary.uploader.upload(imagen)
            imagen_url = upload["secure_url"]
        except Exception as e:
            print("ERROR subiendo imagen a Cloudinary:", e)
            return jsonify({"error": "No se pudo subir la imagen"}), 500
    

    # --------------------------------------
    # CARGAR ÚLTIMA CONFIGURACIÓN GUARDADA
    # --------------------------------------
    cfg = ConfiguracionPuesto.query.order_by(ConfiguracionPuesto.id.desc()).first()

    if cfg:
        score_rosa_cuestionario = calcular_rosa_cuestionario(cfg)
    else:
        score_rosa_cuestionario = 1

    # ------------------------------------------------------------
    # ROSA BIOMECÁNICO DESDE RASPBERRY
    # ------------------------------------------------------------
    score_rosa_biomecanico = int(data.get("score_rosa", 1))
    score_rosa_total = max(score_rosa_biomecanico, score_rosa_cuestionario)


    # ------------------------------------------------------------
    # CREAR REGISTRO EN BD
    # ------------------------------------------------------------
    nueva = Medicion(
        score_rosa=score_rosa_total,
        score_cuello=data.get("score_cuello"),
        score_espalda=data.get("score_espalda"),
        score_brazo=data.get("score_brazo"),
        riesgo_detectado=score_rosa_total >= 5,
        imagen_url=imagen_url,
        notificacion_enviada=False
    )


    db.session.add(nueva)
    db.session.commit()

    # ------------------------------------------------------------
    # SI HAY RIESGO → ENVIAR NOTIFICACIÓN
    # ------------------------------------------------------------
    if nueva.riesgo_detectado:
        ok, detalles = enviar_notificacion_a_todos(
            title="Riesgo de postura detectado",
            body=f"Se detectó riesgo en la medición #{nueva.id_medicion}"
        )

        if ok:
            nueva.notificacion_enviada = True
            db.session.commit()

        return jsonify({
            "ok": True,
            "data": MedicionSchema().dump(nueva),
            "notificacion_enviada": ok,
            "detalles": detalles
        }), 201

    # =============================================================
    # NOTIFICACIÓN SOLO SI EL RIESGO ES SOSTENIDO (≥ 7 por 4 horas)
    # =============================================================
    """if riesgo_sostenido_4h():

        # Evitar enviar múltiples notificaciones
        ultima_notificacion = (
            Medicion.query
            .filter_by(notificacion_enviada=True)
            .order_by(Medicion.timestamp.desc())
            .first()
        )

        if not ultima_notificacion:
            ok, detalles = enviar_notificacion_a_todos(
                title="Riesgo ergonómico prolongado",
                body="Se detectó un puntaje ROSA ≥ 5 durante más de 1,2 horas continuas"
            )

            if ok:
                nueva.notificacion_enviada = True
                db.session.commit()"""

    # =============================================================
    # NOTIFICACIÓN SOLO SI EL RIESGO ES SOSTENIDO (≥ 5 por 1,2 horas)
    # =============================================================
    if riesgo_sostenido():

            # Evitar enviar múltiples notificaciones
            ultima_notificacion = (
                Medicion.query
                .filter_by(notificacion_enviada=True)
                .order_by(Medicion.timestamp.desc())
                .first()
            )

            if not ultima_notificacion:
                ok, detalles = enviar_notificacion_a_todos(
                    title="Riesgo ergonómico prolongado",
                    body="Se detectó un puntaje ROSA ≥ 5 durante más de 1,2 horas continuas"
                )

                if ok:
                    nueva.notificacion_enviada = True
                    db.session.commit()

    # ------------------------------------------------------------
    # SIN RIESGO → SOLO RESPUESTA DE MEDICIÓN
    # ------------------------------------------------------------
    return jsonify(MedicionSchema().dump(nueva)), 201




@lili_bp.route("/configuracion_puesto", methods=["POST"])
def guardar_configuracion_puesto():
    data = request.json

    cfg = ConfiguracionPuesto(**data)

    db.session.add(cfg)
    db.session.commit()

    return jsonify({"ok": True, "mensaje": "Configuración guardada correctamente"})



# SERVIR IMÁGENES
@lili_bp.route("/mediciones/imagen/<nombre>", methods=["GET"])
def obtener_imagen(nombre):
    BASE_DIR = os.path.join(os.getcwd(), "mediciones")
    return send_from_directory(BASE_DIR, nombre)


# ================================================================
# 2. OBTENER TODAS LAS MEDICIONES (GET) → para Streamlit, dashboard
# ================================================================
@lili_bp.route("/mediciones", methods=["GET"])
def obtener_mediciones():
    mediciones = Medicion.query.order_by(Medicion.timestamp.asc()).all()
    return jsonify(MedicionSchema(many=True).dump(mediciones)), 200


# ================================================================
# 3. REGISTRAR TOKEN DE FCM (POST) → desde navegador
# ================================================================
@lili_bp.route("/token", methods=["POST"])
def guardar_token():
    data = request.json
    token = data.get("token")

    if not token:
        return jsonify({"error": "Token faltante"}), 400

    # Verificar si ya existe
    existe = TokenFCM.query.filter_by(token=token).first()
    if existe:
        return jsonify({"ok": True, "mensaje": "Token ya registrado"})

    nuevo = TokenFCM(token=token)
    db.session.add(nuevo)
    db.session.commit()

    return jsonify({"ok": True, "mensaje": "Token guardado"})


# ================================================================
# 4. ENVIAR NOTIFICACIÓN MANUAL (POST) → solo para pruebas
# ================================================================
@lili_bp.route("/notificar", methods=["POST"])
def enviar_notificacion_manual():
    data = request.json
    title = data.get("title")
    body = data.get("body")

    if not title or not body:
        return jsonify({"error": "Falta title o body"}), 400

    ok, msg = enviar_notificacion_a_todos(title, body)

    return jsonify({"ok": ok, "msg": msg})







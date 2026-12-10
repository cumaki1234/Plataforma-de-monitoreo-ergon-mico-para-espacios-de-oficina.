# models.py
from app.extensions import db
from datetime import datetime

class Medicion(db.Model):
    __tablename__ = "mediciones"

    id_medicion = db.Column(db.Integer, primary_key=True, autoincrement=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    score_rosa = db.Column(db.Integer, nullable=False)
    score_cuello = db.Column(db.Integer, nullable=False)
    score_espalda = db.Column(db.Integer, nullable=False)
    score_brazo = db.Column(db.Integer, nullable=False)
    riesgo_detectado = db.Column(db.Boolean, default=False)
    notificacion_enviada = db.Column(db.Boolean, default=False)
    imagen_url = db.Column(db.String(255), nullable=True)



class TokenFCM(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    token = db.Column(db.String(300), unique=True, nullable=False)
    timestamp = db.Column(db.DateTime, server_default=db.func.now())

class ConfiguracionPuesto(db.Model):
    __tablename__ = "configuracion_puesto"

    id = db.Column(db.Integer, primary_key=True)

    # TIEMPO DE USO
    tiempo_uso_perifericos = db.Column(db.Integer, default=0)

    # A1
    espacio_insuficiente_piernas = db.Column(db.Integer, default=0)
    silla_altura_no_regulable = db.Column(db.Integer, default=0)
    a1_ninguno = db.Column(db.Integer, default=0)

    # A2
    silla_profundidad_no_regulable = db.Column(db.Integer, default=0)
    a2_ninguno = db.Column(db.Integer, default=0)

    # A3
    reposabrazos_bordes_duros = db.Column(db.Integer, default=0)
    reposabrazos_demasiado_anchos = db.Column(db.Integer, default=0)
    a3_ninguno = db.Column(db.Integer, default=0)

    # A4
    reposabrazos_no_regulables = db.Column(db.Integer, default=0)
    hombros_encogidos_superficie_alta = db.Column(db.Integer, default=0)
    respaldo_no_regulable = db.Column(db.Integer, default=0)
    a4_ninguno = db.Column(db.Integer, default=0)

    # B1
    sujecion_cuello_hombro = db.Column(db.Integer, default=0)
    telefono_sin_manos_libres = db.Column(db.Integer, default=0)
    b1_ninguno = db.Column(db.Integer, default=0)

    # B2
    distancia_mayor_75cm = db.Column(db.Integer, default=0)
    giro_cuello = db.Column(db.Integer, default=0)
    pantalla_sin_portadocumentos = db.Column(db.Integer, default=0)
    pantalla_con_reflejos = db.Column(db.Integer, default=0)
    b2_ninguno = db.Column(db.Integer, default=0)

    # C1
    raton_pequeno_pinza = db.Column(db.Integer, default=0)
    raton_teclado_diferentes_alturas = db.Column(db.Integer, default=0)
    raton_reposamunecas_duro = db.Column(db.Integer, default=0)
    c1_ninguno = db.Column(db.Integer, default=0)

    # C2
    teclado_elevado_hombros_encogidos = db.Column(db.Integer, default=0)
    alcance_cabeza = db.Column(db.Integer, default=0)
    teclado_bandeja_no_ajustable = db.Column(db.Integer, default=0)
    c2_ninguno = db.Column(db.Integer, default=0)


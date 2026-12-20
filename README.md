# 🪑 Monitoreo Ergonómico en Oficinas

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-Backend-000000?logo=flask&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-Visión%20por%20computador-5C3EE8?logo=opencv&logoColor=white)
![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-IoT-A22846?logo=raspberrypi&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FCM-FFCA28?logo=firebase&logoColor=black)

Plataforma web para el **monitoreo ergonómico en oficinas**, integrada con IoT y Raspberry Pi. Evalúa la postura de los trabajadores mediante visión por computador y el método **ROSA** (Rapid Office Strain Assessment), muestra indicadores e historial en un panel web y envía **alertas y recordatorios de pausas activas** mediante Firebase Cloud Messaging (FCM).

## 📑 Tabla de contenido

- [Características](#-características)
- [Capturas de pantalla](#-capturas-de-pantalla)
- [Arquitectura](#️-arquitectura)
- [Tecnologías utilizadas](#️-tecnologías-utilizadas)
- [Requisitos previos](#-requisitos-previos)
- [Instalación y configuración](#-instalación-y-configuración)
- [Uso](#-uso)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Autor](#-autor)

## ✨ Características

- 📷 **Evaluación postural en tiempo real** con OpenCV.
- 📋 **Puntuación ROSA** para medir el nivel de riesgo ergonómico del puesto de trabajo.
- 📊 **Dashboard** con indicadores y métricas visuales.
- 🗂️ **Registro histórico** de evaluaciones y métricas.
- 🔔 **Notificaciones push** con Firebase FCM ante posturas de riesgo.
- ⏰ **Recordatorios de pausas activas** para prevenir fatiga y lesiones.
- 🍓 **Integración IoT** con Raspberry Pi como nodo de captura.

## 📸 Capturas de pantalla

### Dashboard principal
![Dashboard](screenshots/Dashboard.png)

### Dashboard de métricas
![Dashboard de métricas](screenshots/Metricas.png)

### Evaluación de postura
![Postura](screenshots/postura.png)

### Registro de métricas
![Registro de métricas](screenshots/registro.png)

### Notificaciones
![Notificación](screenshots/Notificacion.png)

## 🏗️ Arquitectura

```
┌──────────────┐   video    ┌────────────────────┐   evalúa    ┌──────────────┐
│ Cámara /     │ ─────────▶ │ Raspberry Pi       │ ──────────▶ │ Servidor     │
│ Sensores     │            │ (OpenCV + ROSA)    │   datos     │ Flask        │
└──────────────┘            └────────────────────┘             └──────┬───────┘
                                                                      │
                                   ┌──────────────────────────────────┼──────────┐
                                   ▼                                  ▼          ▼
                            Dashboard web                      Base de datos   Firebase FCM
                            (indicadores)                      (histórico)     (alertas/pausas)
```

## 🛠️ Tecnologías utilizadas

| Categoría | Herramienta |
|---|---|
| Lenguaje | Python |
| Backend web | Flask |
| Visión por computador | OpenCV |
| Hardware / IoT | Raspberry Pi |
| Notificaciones | Firebase Cloud Messaging (FCM) |
| Metodología de evaluación | ROSA |
| Frontend | HTML, CSS, JavaScript |

## 📋 Requisitos previos

- Python 3.9 o superior.
- Raspberry Pi con cámara compatible (opcional si pruebas en PC con webcam).
- Proyecto en [Firebase](https://console.firebase.google.com/) con Cloud Messaging habilitado.
- Archivo de credenciales de servicio de Firebase.

## 🚀 Instalación y configuración

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/TU_USUARIO/NOMBRE_DEL_REPO.git
   cd NOMBRE_DEL_REPO
   ```

2. **Crea y activa un entorno virtual**

   ```bash
   python -m venv venv
   source venv/bin/activate      # Linux / macOS / Raspberry Pi
   venv\Scripts\activate         # Windows
   ```

3. **Instala las dependencias**

   ```bash
   pip install -r requirements.txt
   ```

4. **Configura Firebase**

   - Descarga tu archivo de credenciales desde la consola de Firebase.
   - Colócalo en la ruta que use el proyecto (por ejemplo `config/firebase-credentials.json`).

5. **Ejecuta la aplicación**

   ```bash
   python app.py
   ```

6. Abre el navegador en `http://localhost:5000`.

## 🖥️ Uso

1. Inicia el servidor y accede al dashboard.
2. Activa la captura desde la Raspberry Pi o la webcam.
3. El sistema evalúa la postura y calcula la puntuación ROSA.
4. Consulta indicadores y el historial en el panel de métricas.
5. Recibe alertas y recordatorios de pausas activas como notificaciones push.

## 🗂️ Estructura del proyecto

<!-- Ajusta los nombres según tu proyecto -->
```
.
├── app.py                # Servidor Flask
├── requirements.txt      # Dependencias
├── templates/            # Vistas HTML
├── static/               # CSS, JS e imágenes
├── screenshots/          # Capturas para el README
└── README.md
```

## 👤 Autor

Desarrollado por **[Bryan Robalino](https://github.com/cumaki1234)**.



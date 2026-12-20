# 🪑 Monitoreo Ergonómico en Oficinas

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API%20Backend-000000?logo=flask&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-Video-5C3EE8?logo=opencv&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Postura-0097A7)
![React](https://img.shields.io/badge/React-Dashboard-61DAFB?logo=react&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-Base%20de%20datos-4479A1?logo=mysql&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FCM-FFCA28?logo=firebase&logoColor=black)
![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-IoT-A22846?logo=raspberrypi&logoColor=white)

Plataforma web para el **monitoreo ergonómico en oficinas**, integrada con IoT y Raspberry Pi. Captura video con una cámara, analiza la postura con **OpenCV y MediaPipe**, calcula el nivel de riesgo mediante el método **ROSA** (Rapid Office Strain Assessment) y envía los resultados a una API en **Flask**. Un dashboard en **React** muestra indicadores e historial, y **Firebase Cloud Messaging (FCM)** envía alertas y recordatorios de pausas activas.

## 📑 Tabla de contenido

- [Características](#-características)
- [Capturas de pantalla](#-capturas-de-pantalla)
- [Arquitectura del sistema](#️-arquitectura-del-sistema)
- [Tecnologías utilizadas](#️-tecnologías-utilizadas)
- [Requisitos previos](#-requisitos-previos)
- [Instalación y configuración](#-instalación-y-configuración)
- [Uso](#-uso)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Autor](#-autor)

## ✨ Características

- 📷 **Captura de video** con cámara conectada a una Raspberry Pi.
- 🧍 **Análisis de postura en tiempo real** con OpenCV y MediaPipe.
- 📋 **Cálculo del nivel de riesgo** basado en el método ROSA.
- 🔌 **API REST en Flask** que recibe los datos en formato JSON.
- 🗄️ **Almacenamiento histórico** en MySQL.
- 📊 **Dashboard en React** con indicadores y gráficos (generados con Matplotlib en el backend).
- 🔔 **Notificaciones push** con Firebase FCM ante posturas de riesgo.
- ⏰ **Recordatorios de pausas activas** para prevenir fatiga y lesiones.

## 📸 Capturas de pantalla

### Dashboard principal
![Dashboard](screenshots/Dashboard.png)

### Dashboard de métricas
![Dashboard de métricas](screenshots/metricas.png)

### Evaluación de postura
![Postura](screenshots/postura.png)

### Registro de métricas
![Registro de métricas](screenshots/registro.png)

### Notificaciones
![Notificación](screenshots/Notificacion.png)

## 🏗️ Arquitectura del sistema

![Diagrama de arquitectura](screenshots/Diagrama.png)

El sistema se compone de cuatro capas:

1. **Hardware (Raspberry Pi):** una cámara captura video y la Raspberry ejecuta una sub-capa de procesamiento local:
   - **OpenCV:** captura del video.
   - **MediaPipe:** análisis de la postura.
   - **Cálculo de riesgo:** nivel de riesgo según el método ROSA.
2. **API Backend (Flask):** recibe los datos de la Raspberry en **JSON** mediante peticiones `GET/POST`, los guarda en la base de datos, maneja los gráficos con Matplotlib y envía datos a Firebase para disparar notificaciones.
3. **Base de datos (MySQL):** almacena el historial de mediciones y evaluaciones; la API escribe y consulta los datos.
4. **Dashboard (React):** consume la API con solicitudes `GET/POST/PUT`, recibe los datos en JSON y muestra las notificaciones enviadas por **Firebase Cloud Messaging**.

## 🛠️ Tecnologías utilizadas

| Capa | Herramientas |
|---|---|
| Hardware / IoT | Raspberry Pi, cámara web |
| Procesamiento de postura | Python, OpenCV, MediaPipe |
| Evaluación ergonómica | Método ROSA |
| Backend | Flask (API REST), Matplotlib |
| Base de datos | MySQL |
| Frontend | React |
| Notificaciones | Firebase Cloud Messaging (FCM) |

## 📋 Requisitos previos

- Python 3.9 o superior.
- Node.js y npm (para el dashboard en React).
- Servidor MySQL en ejecución.
- Raspberry Pi con cámara compatible (opcional para pruebas: un PC con webcam).
- Proyecto en [Firebase](https://console.firebase.google.com/) con Cloud Messaging habilitado y su archivo de credenciales.

## 🚀 Instalación y configuración

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/TU_USUARIO/NOMBRE_DEL_REPO.git
   cd NOMBRE_DEL_REPO
   ```

2. **Configura la base de datos**

   Crea la base de datos en MySQL e importa el script del proyecto (si lo tienes):

   ```sql
   CREATE DATABASE nombre_bd;
   ```

3. **Backend (Flask)**

   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate      # Linux / macOS
   venv\Scripts\activate         # Windows
   pip install -r requirements.txt
   python app.py
   ```

4. **Dashboard (React)**

   ```bash
   cd frontend
   npm install
   npm start
   ```

5. **Raspberry Pi (captura y análisis)**

   ```bash
   cd raspberry
   pip install -r requirements.txt
   python main.py
   ```

6. **Configura las variables sensibles** (credenciales de MySQL, Firebase y URL de la API) en un archivo `.env` o similar.

## 🖥️ Uso

1. Inicia el backend, el dashboard y el script de la Raspberry Pi.
2. La Raspberry captura video, analiza la postura y calcula el riesgo ROSA.
3. Los resultados se envían a la API en formato JSON y se guardan en MySQL.
4. Abre el dashboard para ver indicadores, métricas e historial.
5. Recibe alertas y recordatorios de pausas activas como notificaciones push.

## 🗂️ Estructura del proyecto

<!-- Ajusta los nombres a tus carpetas reales -->
```
.
├── backend/          # API Flask (rutas, modelos, gráficos)
├── frontend/         # Dashboard en React
├── raspberry/        # Captura de video, MediaPipe y cálculo ROSA
├── screenshots/      # Capturas y diagrama para el README
└── README.md
```


## 👤 Autor

Desarrollado por **[Bryan Robalino](https://github.com/cumaki1234)**.

<!-- Opcional: agrega una licencia, por ejemplo MIT, con un archivo LICENSE -->

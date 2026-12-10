from flask import Flask
from config import Config
from .extensions import db
from flask_cors import CORS
from .routes import lili_bp
import firebase_admin
from firebase_admin import credentials
import os
import cloudinary
import cloudinary.uploader


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # ---------------------------------------------------
    # CONFIGURAR CLOUDINARY
    # ---------------------------------------------------
    cloudinary.config(
        cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
        api_key=os.getenv("CLOUDINARY_API_KEY"),
        api_secret=os.getenv("CLOUDINARY_API_SECRET")
    )

    # Inicializar extensiones
    db.init_app(app)

    # Crear tablas automáticamente si no existen
    with app.app_context():
        db.create_all()


    # Habilitar CORS para tu API
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Registrar Blueprint
    app.register_blueprint(lili_bp, url_prefix="/api/v1")

    # ---------------------------------------------------
    # Inicializar Firebase Admin solo una vez
    # ---------------------------------------------------
    cred_path = os.getenv("FIREBASE_CREDENTIALS")

    if not firebase_admin._apps:
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)

    return app

from firebase_admin import messaging
from app.models import TokenFCM

def enviar_notificacion_a_todos(title, body):
    tokens = [t.token for t in TokenFCM.query.all()]

    if not tokens:
        return False, "No existen tokens registrados"

    enviados = 0

    for token in tokens:
        try:
            message = messaging.Message(
                notification=messaging.Notification(
                    title=title,
                    body=body
                ),
                token=token
            )
            messaging.send(message)
            enviados += 1
        except Exception as e:
            print(f"Error con token {token}: {e}")

    return True, f"Notificaciones enviadas correctamente: {enviados}"

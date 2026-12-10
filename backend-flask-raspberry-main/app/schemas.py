from marshmallow import Schema, fields

class MedicionSchema(Schema):
    id_medicion = fields.Int()
    timestamp = fields.DateTime()
    score_rosa = fields.Int(required=True)
    score_cuello = fields.Int(required=True)
    score_espalda = fields.Int(required=True)
    score_brazo = fields.Int(required=True)
    riesgo_detectado = fields.Bool(required=True)
    notificacion_enviada = fields.Bool()
    imagen_url = fields.Str() 


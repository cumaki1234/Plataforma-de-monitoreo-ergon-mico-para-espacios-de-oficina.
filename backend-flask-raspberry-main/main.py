from flask import Flask, render_template
from flask import jsonify
from app.routes.lili import lili_bp

app = Flask(__name__)

# Rutas GET
@app.route('/api/v1/transaccions', methods=['GET'])
# colocarle id para conseguir mediante <id> (solo si es necesario)

def get_transactions():
    response = "No hay transacciones"
    return jsonify(response)

# Rutas POST
@app.route('/api/v2/transaccions', methods=['POST'])

def save_transactions():
    response = {'state': "Dashboard guardado"}
    return jsonify(response)

# Rutas DELETE
@app.route('/api/v3/transaccions', methods=['DELETE'])

def delete_transactions():
    response = {'state': "Dashboard eliminado"}
    return jsonify(response)

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


app.register_blueprint(lili_bp, url_prefix="/api/v1")

if __name__ == '__main__':
    app.run(debug=True)


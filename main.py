from flask import Flask, jsonify, request, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chatbot():
    data = request.get_json()
    user_message = data.get("mensaje", "").lower()

    if "hola" in user_message:
        response = "¡Hola! ¿Cómo estás?"
    elif "como estas" in user_message or "como está" in user_message:
        response = "¡Muy bien, gracias por preguntar! ¿En qué puedo ayudarte?"
    elif "adios" in user_message or "bye" in user_message:
        response = "¡Hasta luego! Que tengas un buen día."
    elif "gracias" in user_message:
        response = "¡De nada! Es un placer ayudarte."
    elif "nombre" in user_message:
        response = "Soy un chatbot creado con Flask. ¡Mucho gusto!"
    else:
        response = "Lo siento, no entiendo tu mensaje. ¿Puedes intentar con otra pregunta?"

    return jsonify({"respuesta": response})

if __name__ == "__main__":
    app.run(debug=True)

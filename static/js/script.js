const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const typingIndicator = document.getElementById('typingIndicator');

// Enfocar el input al cargar la página
window.onload = function () {
    messageInput.focus();
};

// Permitir enviar mensaje con Enter
messageInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;

    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);

    // Scroll hacia abajo
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    typingIndicator.style.display = 'block';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

async function sendMessage() {
    const message = messageInput.value.trim();

    if (message === '') {
        return;
    }

    // Deshabilitar input y botón
    messageInput.disabled = true;
    sendButton.disabled = true;

    // Mostrar mensaje del usuario
    addMessage(message, true);

    // Limpiar input
    messageInput.value = '';

    // Mostrar indicador de escritura
    showTypingIndicator();

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                mensaje: message
            })
        });

        if (response.ok) {
            const data = await response.json();

            // Simular tiempo de respuesta del bot
            setTimeout(() => {
                hideTypingIndicator();
                addMessage(data.respuesta, false);

                // Rehabilitar input y botón
                messageInput.disabled = false;
                sendButton.disabled = false;
                messageInput.focus();
            }, 800);
        } else {
            throw new Error('Error en la respuesta del servidor');
        }
    } catch (error) {
        console.error('Error:', error);
        hideTypingIndicator();
        addMessage('Lo siento, hubo un error al procesar tu mensaje. Por favor, inténtalo de nuevo.', false);

        // Rehabilitar input y botón
        messageInput.disabled = false;
        sendButton.disabled = false;
        messageInput.focus();
    }
}

// Limpiar el mensaje de bienvenida cuando se envíe el primer mensaje
let isFirstMessage = true;
const originalSendMessage = sendMessage;
sendMessage = function () {
    if (isFirstMessage) {
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }
        isFirstMessage = false;
    }
    originalSendMessage();
};
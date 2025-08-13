<style>
body {
    font-family: 'Montserrat', sans-serif;
}
.c-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 70px;
    height: 70px;
    background: url('https://framerusercontent.com/images/uvgx4LpdArstEFjK7yhfEcgIEo.png') no-repeat center/contain;
    cursor: pointer;
    border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0, 0, 0, .2);
    z-index: 1000;
    transition: box-shadow .3s;
}
.c-btn:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, .3);
}
.c-popup {
    display: none;
    position: fixed;
    bottom: 110px;
    right: 20px;
    width: 320px;
    background: #fff;
    border-radius: 10px;
    border: 1px solid transparent;
    box-shadow: 0 4px 8px rgba(0, 0, 0, .2);
    z-index: 1001;
}
.c-popup.open {
    border-color: #AC865C;
    animation: fadeIn .5s forwards;
}
.c-header {
    background: #AC865C;
    color: #fff;
    padding: 12px 16px;
    font-weight: 600;
    display: flex;
    align-items: center;
    border-radius: 10px 10px 0 0;
    position: relative;
}
.c-header img {
    width: 32px;
    height: 32px;
    margin-right: 12px;
}
.c-close {
    position: absolute;
    top: 10px;
    right: 14px;
    font-size: 20px;
    cursor: pointer;
    color: #fff;
}
.c-body {
    padding: 20px;
    font-weight: 400;
    animation: fadeIn .5s forwards;
}
.c-btn-action {
    background: transparent;
    color: #AC865C;
    border: 2px solid #AC865C;
    padding: 12px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-size: 16px;
    transition: background .3s, color .3s;
    margin-top: 12px;
}
.c-btn-action:hover {
    background: #AC865C;
    color: #fff;
}
.link {
    color: #AC865C;
    font-weight: 600;
    text-decoration: none;
}
.link:hover {
    text-decoration: underline;
}
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>

<div class="c-btn" onclick="toggleChatPopup()" aria-label="Abrir chat"></div>
<div class="c-popup" id="chatPopup" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="c-header">
        <img src="https://framerusercontent.com/images/uvgx4LpdArstEFjK7yhfEcgIEo.png" alt="Ícone da Frame">Frame - Atendimento
        <span class="c-close" onclick="toggleChatPopup()" aria-label="Fechar chat">×</span>
    </div>
    <div class="c-body" id="chatBody"></div>
</div>

<script>
const chatPopup = document.getElementById('chatPopup');
const chatBody = document.getElementById('chatBody');

function toggleChatPopup() {
    const isOpen = chatPopup.style.display === 'block';
    chatPopup.style.display = isOpen ? 'none' : 'block';
    chatPopup.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
    if (!isOpen) {
        chatPopup.classList.add('open');
        startChat(); // Start the chat when opening the popup
    } else {
        chatPopup.classList.remove('open');
    }
}

// Your existing chatbot code goes here, with adjustments to use chatBody instead of chatMessages
document.addEventListener('DOMContentLoaded', () => {
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'frame-chatbot-container';
    chatBody.appendChild(chatbotContainer);

    const chatMessages = document.createElement('div');
    chatMessages.id = 'frame-chat-messages';
    chatbotContainer.appendChild(chatMessages);

    const chatInput = document.createElement('div');
    chatInput.id = 'frame-chat-input';
    chatbotContainer.appendChild(chatInput);

    let currentLanguage = 'pt'; // Default language
    let currentUser Type = null; // 'contratante' or 'criadora'

    const messages = {
        // Your messages object remains unchanged
    };

    // Function to simulate typing effect
    function typeWriterEffect(text, element, delay = 50) {
        let i = 0;
        element.innerHTML = ''; // Clear previous text
        return new Promise(resolve => {
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, delay);
                } else {
                    resolve();
                }
            }
            type();
        });
    }

    // Function to display a message in the chat
    function displayMessage(text, isUser  = false) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message');
        if (isUser ) {
            msgDiv.classList.add('user-message');
        } else {
            msgDiv.classList.add('bot-message');
        }
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to bottom
        return typeWriterEffect(text, msgDiv);
    }

    // Function to display options as buttons
    function displayOptions(options, callback) {
        chatInput.innerHTML = ''; // Clear previous options
        options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.classList.add('chat-option-button');
            button.onclick = () => {
                displayMessage(option.text, true); // Show user's choice
                callback(option.value);
            };
            chatInput.appendChild(button);
        });
    }

    // Chatbot flow functions
    async function startChat() {
        await displayMessage(messages[currentLanguage].welcome);
        await displayMessage(messages[currentLanguage].selectLanguage);
        displayOptions([
            { text: "Português", value: "pt" },
            { text: "Español", value: "es" },
            { text: "English", value: "en" }
        ], handleLanguageSelection);
    }

    async function handleLanguageSelection(lang) {
        currentLanguage = lang;
        await displayMessage(messages[currentLanguage].selectUser Type);
        displayOptions([
            { text: messages[currentLanguage].faq.contratante.question.replace("Quero contratar uma modelo", "Sou Contratante / Comprador"), value: "contratante" },
            { text: messages[currentLanguage].faq.criadora.tornarAgenciada.question.replace("Como me tornar uma Criadora Agenciada?", "Sou Criadora / Anunciante"), value: "criadora" }
        ], handleUser TypeSelection);
    }

    async function handleUser TypeSelection(userType) {
        currentUser Type = userType;
        await displayMessage(messages[currentLanguage][userType + 'Options']);
        const faqOptions = Object.values(messages[currentLanguage].faq[userType]).map(item => ({
            text: item.question,
            value: item.question // Use question as value for simplicity
        }));
        displayOptions(faqOptions, handleFaqQuestion);
    }

    async function handleFaqQuestion(question) {
        const faqItem = Object.values(messages[currentLanguage].faq[currentUser Type]).find(item => item.question === question);
        if (faqItem) {
            await displayMessage(faqItem.answer);
            if (faqItem.buttonText && faqItem.buttonLink) {
                const button = document.createElement('button');
                button.textContent = faqItem.buttonText;
                button.classList.add('chat-action-button');
                button.onclick = () => window.open(faqItem.buttonLink, '_blank');
                chatInput.innerHTML = ''; // Clear previous options
                chatInput.appendChild(button);
            }
            // Option to go back to main menu or ask another question
            const backButton = document.createElement('button');
            backButton.textContent = messages[currentLanguage].faq.outrasDuvidas.question; // "Outras dúvidas"
            backButton.classList.add('chat-option-button');
            backButton.onclick = () => handleUser TypeSelection(currentUser Type); // Go back to user type options
            chatInput.appendChild(backButton);
        } else {
            await displayMessage("Desculpe, não entendi sua pergunta. Por favor, tente novamente ou selecione uma das opções.");
            handleUser TypeSelection(currentUser Type); // Go back to user type options
        }
    }

    // Start the chatbot
    startChat();
});
</script>

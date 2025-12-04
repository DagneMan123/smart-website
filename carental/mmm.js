class AIChatbot {
    constructor() {
        this.chatMessages = document.getElementById('chat-messages');
        this.userInput = document.getElementById('user-input');
        this.sendButton = document.getElementById('send-button');
        this.voiceButton = document.getElementById('voice-button');
        
        this.knowledgeBase = {
            greetings: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
            farewells: ["bye", "goodbye", "see you", "see ya", "take care"],
            thanks: ["thanks", "thank you", "appreciate it"],
            capabilities: ["what can you do", "help", "abilities", "features"],
            creator: ["who made you", "who created you", "who built you"],
            feelings: ["how are you", "how's it going", "how do you feel"],
            name: ["what's your name", "who are you"]
        };
        
        this.responses = {
            greeting: ["Hello! How can I help you today?", "Hi there! What can I do for you?", "Hey! Nice to see you."],
            farewell: ["Goodbye! Have a great day!", "See you later!", "Take care!"],
            thanks: ["You're welcome!", "Happy to help!", "My pleasure!"],
            capabilities: [
                "I can answer questions, have conversations, and help with various topics. " +
                "Try asking me about general knowledge, current events, or even for recommendations.",
                "I'm an AI assistant capable of natural conversations. I can discuss many topics, " +
                "answer questions, and help with information you need."
            ],
            creator: [
                "I was created by a team of developers using modern web technologies and natural language processing.",
                "I'm an AI chatbot built with JavaScript to demonstrate conversational interfaces."
            ],
            feeling: ["I'm just a program, but I'm functioning well! How about you?", "I don't have feelings, but thanks for asking!"],
            name: ["I'm an AI chatbot assistant. You can call me ChatBot.", "I'm your friendly neighborhood AI assistant!"],
            default: [
                "I'm not sure I understand. Could you rephrase that?",
                "Interesting question. Can you provide more details?",
                "I'm still learning. Could you ask me something else?"
            ]
        };
        
        this.init();
    }
    
    init() {
        // Event listeners
        this.sendButton.addEventListener('click', () => this.handleUserMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserMessage();
        });
        
        // Voice recognition setup
        this.setupVoiceRecognition();
    }
    
    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.voiceButton.addEventListener('click', () => this.toggleVoiceRecognition());
        } else {
            this.voiceButton.style.display = 'none';
        }
    }
    
    toggleVoiceRecognition() {
        if (this.voiceButton.classList.contains('listening')) {
            this.stopVoiceRecognition();
        } else {
            this.startVoiceRecognition();
        }
    }
    
    startVoiceRecognition() {
        this.voiceButton.classList.add('listening');
        this.recognition.start();
        
        this.recognition.onstart = () => {
            this.addMessage('user', 'Listening...');
        };
        
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.userInput.value = transcript;
            this.handleUserMessage();
        };
        
        this.recognition.onerror = (event) => {
            this.addMessage('bot', `Error: ${event.error}`);
            this.stopVoiceRecognition();
        };
        
        this.recognition.onend = () => {
            this.stopVoiceRecognition();
        };
    }
    
    stopVoiceRecognition() {
        if (this.recognition) {
            this.recognition.stop();
        }
        this.voiceButton.classList.remove('listening');
    }
    
    handleUserMessage() {
        const message = this.userInput.value.trim();
        if (message === '') return;
        
        this.addMessage('user', message);
        this.userInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate processing delay
        setTimeout(() => {
            this.removeTypingIndicator();
            this.generateResponse(message);
        }, 1000 + Math.random() * 2000);
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="message-sender">AI Assistant</div>
                <div class="message-text typing-indicator">
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                </div>
            </div>
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
        `;
        typingDiv.id = 'typing-indicator';
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    generateResponse(userMessage) {
        const lowerCaseMessage = userMessage.toLowerCase();
        let response;
        
        // Check for matching intents
        if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.greetings)) {
            response = this.getRandomResponse(this.responses.greeting);
        } 
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.farewells)) {
            response = this.getRandomResponse(this.responses.farewell);
        }
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.thanks)) {
            response = this.getRandomResponse(this.responses.thanks);
        }
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.capabilities)) {
            response = this.getRandomResponse(this.responses.capabilities);
        }
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.creator)) {
            response = this.getRandomResponse(this.responses.creator);
        }
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.feelings)) {
            response = this.getRandomResponse(this.responses.feeling);
        }
        else if (this.checkIntent(lowerCaseMessage, this.knowledgeBase.name)) {
            response = this.getRandomResponse(this.responses.name);
        }
        else if (lowerCaseMessage.includes('time')) {
            const time = new Date().toLocaleTimeString();
            response = `The current time is ${time}`;
        }
        else if (lowerCaseMessage.includes('date')) {
            const date = new Date().toLocaleDateString();
            response = `Today's date is ${date}`;
        }
        else {
            response = this.getRandomResponse(this.responses.default);
        }
        
        this.addMessage('bot', response);
    }
    
    checkIntent(message, intentArray) {
        return intentArray.some(intent => message.includes(intent));
    }
    
    getRandomResponse(responseArray) {
        return responseArray[Math.floor(Math.random() * responseArray.length)];
    }
    
    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-sender">${sender === 'bot' ? 'AI Assistant' : 'You'}</div>
                <div class="message-text">${text}</div>
                <div class="message-time">${timeString}</div>
            </div>
            <div class="message-avatar">
                <i class="fas ${sender === 'bot' ? 'fa-robot' : 'fa-user'}"></i>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}

// Initialize the chatbot when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AIChatbot();
});
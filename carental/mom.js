class VoiceCalculator {
    constructor() {
        this.expressionElement = document.getElementById('expression');
        this.resultElement = document.getElementById('result');
        this.voiceBtn = document.getElementById('voice-btn');
        this.statusElement = document.getElementById('status');
        
        this.operations = {
            'plus': '+',
            'add': '+',
            'minus': '-',
            'subtract': '-',
            'times': '*',
            'multiplied by': '*',
            'multiply': '*',
            'divided by': '/',
            'divide': '/',
            'over': '/',
            'modulus': '%',
            'mod': '%',
            'power': '**',
            'raised to': '**',
            'to the power of': '**'
        };
        
        this.numberWords = {
            'zero': '0',
            'one': '1',
            'two': '2',
            'three': '3',
            'four': '4',
            'five': '5',
            'six': '6',
            'seven': '7',
            'eight': '8',
            'nine': '9',
            'ten': '10',
            'eleven': '11',
            'twelve': '12',
            'thirteen': '13',
            'fourteen': '14',
            'fifteen': '15',
            'sixteen': '16',
            'seventeen': '17',
            'eighteen': '18',
            'nineteen': '19',
            'twenty': '20',
            'thirty': '30',
            'forty': '40',
            'fifty': '50',
            'sixty': '60',
            'seventy': '70',
            'eighty': '80',
            'ninety': '90',
            'hundred': '100',
            'thousand': '1000',
            'million': '1000000'
        };
        
        this.specialFunctions = {
            'square root of': 'Math.sqrt',
            'squared': '**2',
            'cubed': '**3'
        };
        
        this.init();
    }
    
    init() {
        this.voiceBtn.addEventListener('click', this.toggleVoiceRecognition.bind(this));
        
        // Check if browser supports speech recognition
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.statusElement.textContent = 'Speech recognition not supported in this browser';
            this.voiceBtn.disabled = true;
            this.voiceBtn.style.opacity = '0.5';
        }
    }
    
    toggleVoiceRecognition() {
        if (this.voiceBtn.classList.contains('listening')) {
            this.stopRecognition();
        } else {
            this.startRecognition();
        }
    }
    
    startRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';
        
        this.recognition.onstart = () => {
            this.voiceBtn.classList.add('listening');
            this.statusElement.textContent = 'Listening... Speak now';
        };
        
        this.recognition.onerror = (event) => {
            this.stopRecognition();
            this.statusElement.textContent = `Error: ${event.error}`;
            this.speak('Sorry, there was an error. Please try again.');
        };
        
        this.recognition.onend = () => {
            if (this.voiceBtn.classList.contains('listening')) {
                this.stopRecognition();
                this.statusElement.textContent = 'Click microphone to try again';
            }
        };
        
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            this.processVoiceCommand(transcript);
        };
        
        this.recognition.start();
    }
    
    stopRecognition() {
        if (this.recognition) {
            this.recognition.stop();
        }
        this.voiceBtn.classList.remove('listening');
    }
    
    processVoiceCommand(transcript) {
        this.statusElement.textContent = `You said: "${transcript}"`;
        this.expressionElement.textContent = transcript;
        
        try {
            // Convert spoken words to math expression
            let mathExpression = this.convertToMathExpression(transcript);
            
            // Evaluate the expression
            const result = this.evaluateExpression(mathExpression);
            
            // Display and speak the result
            this.resultElement.textContent = `= ${result}`;
            this.speak(`The result is ${result}`);
            
        } catch (error) {
            this.handleError(error);
        }
    }
    
    convertToMathExpression(transcript) {
        // Handle special functions first
        for (const [phrase, func] of Object.entries(this.specialFunctions)) {
            if (transcript.includes(phrase)) {
                const numberPart = transcript.replace(phrase, '').trim();
                const number = this.convertNumberWords(numberPart);
                return `${func}(${number})`;
            }
        }
        
        // Replace number words with digits
        let expression = transcript;
        for (const [word, digit] of Object.entries(this.numberWords)) {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            expression = expression.replace(regex, digit);
        }
        
        // Replace operation words with symbols
        for (const [word, symbol] of Object.entries(this.operations)) {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            expression = expression.replace(regex, symbol);
        }
        
        // Remove any remaining non-math characters
        expression = expression.replace(/[^0-9+\-*/.%^()\s]/g, '');
        expression = expression.replace(/\s+/g, ' ').trim();
        
        return expression;
    }
    
    convertNumberWords(text) {
        // Handle compound numbers like "twenty five" -> 25
        const words = text.split(/[\s-]+/);
        let number = 0;
        let current = 0;
        
        for (const word of words) {
            if (this.numberWords[word]) {
                const value = parseInt(this.numberWords[word]);
                
                if (value >= 100) {
                    current *= value;
                    number += current;
                    current = 0;
                } else if (value >= 20 && value < 100) {
                    current = value;
                } else {
                    current += value;
                }
            }
        }
        
        number += current;
        return number.toString();
    }
    
    evaluateExpression(expression) {
        // Validate expression first
        if (!expression || !/^[0-9+\-*/.%^()\s]+$/.test(expression)) {
            throw new Error('Invalid mathematical expression');
        }
        
        // Use Function constructor for safe evaluation
        try {
            // eslint-disable-next-line no-new-func
            return new Function(`return ${expression}`)();
        } catch (error) {
            throw new Error('Could not evaluate the expression');
        }
    }
    
    speak(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            speechSynthesis.speak(utterance);
        }
    }
    
    handleError(error) {
        console.error('Error:', error);
        this.resultElement.textContent = 'Error';
        this.statusElement.textContent = error.message || 'An error occurred';
        this.speak('Sorry, I could not calculate that. Please try again.');
    }
}

// Initialize the calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VoiceCalculator();
});
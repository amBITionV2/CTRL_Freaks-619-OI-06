// =======================================================
// GLOBAL STATE FLAG
// This variable controls all conditional voice features.
// =======================================================
let isVisuallyImpaired = false;

// =======================================================
// 1. INITIALIZE VARIABLES (Grab all elements from index.html)
// =======================================================

// A. Core UI Sections
const initialPromptSection = document.getElementById('initial-prompt');
const appContentSection = document.getElementById('app-content');

// B. Initial Prompt Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const promptText = document.getElementById('prompt-text');
const manualInput = document.getElementById('manual-input');
const submitManualBtn = document.getElementById('submitManualBtn');

// C. Myth Buster Elements
const currentMyth = document.getElementById('current-myth');
const trueBtn = document.getElementById('trueBtn');
const falseBtn = document.getElementById('falseBtn');
const mythExplanation = document.getElementById('myth-explanation');

// D. Period Tracker Elements
const dateInput = document.getElementById('date-input');
const symptomInput = document.getElementById('symptom-input');
const logBtn = document.getElementById('logBtn');
const logStatus = document.getElementById('log-status');
const entryList = document.getElementById('entry-list');

// E. Chatbot Elements
const chatOutput = document.getElementById('chat-output');
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chatSendBtn');
const voiceChatBtn = document.getElementById('voiceChatBtn');


// =======================================================
// 2. CONDITIONAL VOICE FUNCTIONS (The Accessibility Core)
// =======================================================

/**
 * Text-to-Speech (TTS) Function.
 * Only speaks if isVisuallyImpaired is true.
 */
function speak(text) {
    if (!isVisuallyImpaired) {
        console.log(`TTS disabled. Would have said: "${text}"`);
        return; // Exit if voice mode is off
    }

    // Standard Web Speech API implementation
    const utterance = new SpeechSynthesisUtterance(text);
    // You can set voice, pitch, and rate here if needed
    speechSynthesis.speak(utterance);
    console.log(`TTS activated: ${text}`);
}

/**
 * Speech Recognition (SR) Function.
 * Only listens if isVisuallyImpaired is true.
 * @param {Function} callback - Function to run with the transcribed text.
 */
function listen(callback) {
    if (!isVisuallyImpaired) {
        console.warn("SR disabled. Manual input required.");
        return; // Exit if voice mode is off
    }
    
    // Check for browser compatibility
    if (!('webkitSpeechRecognition' in window)) {
        speak("Speech recognition is not supported in this browser. Please use manual input.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    speak("Listening now...");
    recognition.start();

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        console.log('Voice Input:', transcript);
        callback(transcript);
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        speak("Sorry, I didn't catch that. Please try again.");
    };
}


// =======================================================
// 3. STATE MANAGEMENT AND INITIAL PROMPT LOGIC
// =======================================================

/**
 * Sets the global state and reveals the main content.
 * @param {boolean} state - true for voice mode, false for manual mode.
 */
function setAppState(state) {
    isVisuallyImpaired = state;

    // A. Show/Hide Content
    initialPromptSection.style.display = 'none';
    appContentSection.style.display = 'block';

    // B. Customize UI based on state
    if (isVisuallyImpaired) {
        // Show voice buttons and hints
        voiceChatBtn.style.display = 'inline-block';
        document.querySelectorAll('.voice-hint').forEach(el => el.style.display = 'inline');
        
        // Hide manual input elements where voice is primary
        chatInput.style.display = 'none';
        chatSendBtn.style.display = 'none';

        speak("Voice mode successfully activated. You can now use voice commands throughout the app.");
    } else {
        // Hide voice buttons/hints (already the default, but good for clarity)
        voiceChatBtn.style.display = 'none';
        document.querySelectorAll('.voice-hint').forEach(el => el.style.display = 'none');
    }

    // C. Immediately load the first feature (Myth Buster)
    loadMyth();
}

// Event Listeners for the Initial Prompt
yesBtn.addEventListener('click', () => setAppState(true));
noBtn.addEventListener('click', () => setAppState(false));

submitManualBtn.addEventListener('click', () => {
    const input = manualInput.value.toLowerCase().trim();
    if (input === 'yes') {
        setAppState(true);
    } else if (input === 'no') {
        setAppState(false);
    } else {
        promptText.textContent = "Please type 'Yes' or 'No'.";
    }
});

// Initial Text-to-Speech Prompt on page load
window.onload = () => {
    // Only speak the prompt if speech synthesis is available
    if ('speechSynthesis' in window) {
        speak(promptText.textContent);
    }
};


// =======================================================
// 4. FEATURE IMPLEMENTATION (Using conditional logic)
// =======================================================

// --- MYTH BUSTER ---

const myths = [
    { myth: "You cannot get pregnant during your period.", correct: false, explanation: "False. While less likely, pregnancy is possible, especially if you have a short cycle or long period, as sperm can live up to 5 days." },
    { myth: "Cramping during the menstrual cycle is always abnormal.", correct: false, explanation: "False. Mild cramping is very common. Severe pain that interferes with daily life should be discussed with a doctor." }
];

let currentMythData = null;

function loadMyth() {
    currentMythData = myths[Math.floor(Math.random() * myths.length)];
    currentMyth.textContent = currentMythData.myth;
    mythExplanation.textContent = "";

    // If voice mode is on, read the myth and prompt for voice input
    if (isVisuallyImpaired) {
        speak(`Myth Buster: ${currentMythData.myth}. Say 'True' or 'False'.`);
        listen(checkMythAnswer);
    }
}

function checkMythAnswer(answer) {
    const isCorrect = (answer.includes('true') && currentMythData.correct) || (answer.includes('false') && !currentMythData.correct);
    
    let resultText = isCorrect ? "That is correct!" : "That is incorrect.";
    resultText += currentMythData.explanation;

    mythExplanation.textContent = resultText;
    speak(resultText + " Loading next feature.");
}

// Manual button listeners for Myth Buster
trueBtn.addEventListener('click', () => checkMythAnswer('true'));
falseBtn.addEventListener('click', () => checkMythAnswer('false'));


// --- PERIOD TRACKER ---

logBtn.addEventListener('click', handleLogInput);

function handleLogInput() {
    if (isVisuallyImpaired) {
        speak("Say today's date and a symptom to log, for example: 'Log October fifth, moderate flow'.");
        listen(processVoiceLog);
    } else {
        // Manual input
        processManualLog(dateInput.value, symptomInput.value);
    }
}

function processVoiceLog(transcript) {
    // A quick hackathon way to parse voice input for logging
    // A robust solution would use a natural language processing library
    const date = new Date().toLocaleDateString(); // Simplicity: use today's date for quick logging
    const symptom = transcript.replace('log', '').trim();

    processManualLog(date, symptom);
    speak(`Logged successfully: ${symptom} on ${date}.`);
}

function processManualLog(date, symptom) {
    if (!date || !symptom) {
        logStatus.textContent = "Date and symptom are required.";
        speak("Date and symptom are required.");
        return;
    }

    const newEntry = document.createElement('li');
    newEntry.textContent = `${date}: ${symptom}`;
    entryList.prepend(newEntry);
    logStatus.textContent = "Entry logged!";
}


// --- CHATBOT ---

chatSendBtn.addEventListener('click', handleChatInput);
voiceChatBtn.addEventListener('click', handleChatInput);

function handleChatInput() {
    if (isVisuallyImpaired) {
        speak("What is your question?");
        listen(sendChatQuery);
    } else {
        // Manual input
        const query = chatInput.value.trim();
        if (query) sendChatQuery(query);
    }
}

function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatOutput.appendChild(msg);
    chatOutput.scrollTop = chatOutput.scrollHeight; // Scroll to bottom
}

function sendChatQuery(query) {
    if (!query) return;

    appendMessage('You', query);
    chatInput.value = ''; // Clear manual input

    // Call the Node.js backend API
    fetch(`/api/chat?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            appendMessage('Mivra', data.answer);
            
            // If voice mode is on, read the chatbot's answer
            if (isVisuallyImpaired) {
                speak(data.answer);
            }
        })
        .catch(error => {
            const errorMsg = 'Sorry, the chatbot service is currently unavailable.';
            appendMessage('Mivra', errorMsg);
            speak(errorMsg);
            console.error('Chatbot API Error:', error);
        });
}
💖 Mivra: Accessible Women's Health Tracker
✨ Project Concept
MI - ME/MY
VRA - TRUTH (in French)

So we present to you!!!! - MIVRA - My choice, My health, My wellness

Mivra is an inclusive web application designed to support women's health with a core focus on accessibility.

Our unique selling proposition is a robust voice-guided system that allows blind or visually impaired women to fully utilize all features, including period tracking, myth-busting, and chatbot consultation, using only their voice.

Key Features
Inclusive Design: Full text-to-speech (TTS) and speech recognition (SR) support for visually impaired users.

Myth Buster: Interactive True/False quiz that educates users on common health misconceptions.

Period Tracker: Simple logging of cycles and symptoms via manual or voice input.

Chatbot: Quick, simple answers to common women's health questions.

🚀 Setup & Installation (Hackathon Quick Start)
This project is built using Node.js (Express) for the server/API and a vanilla HTML/JS frontend, deployed via Vercel.

Prerequisites
You need the following installed on your machine:

Node.js (and npm)

Visual Studio Code (VS Code)

Git (for version control and deployment)

🛠️ Local Installation Steps
Clone the Repository:

Bash

git clone YOUR_GITHUB_REPO_URL
cd mivra-hackathon
Install Dependencies:

Bash

npm install
(This installs the Express package defined in package.json)

Run the Server:

Bash

npm start
or

Bash

node server.js
View the App:
Open your web browser and navigate to: http://localhost:3000

(The app is now running! Try selecting "Yes (Voice Mode)" to test the accessibility features.)

💻 Technical Stack
Area	Technology	Reason for Use
Frontend	HTML5, CSS3, JavaScript	Simple, fast, and light for a hackathon.
Accessibility	Web Speech API (TTS & SR)	Enables native browser support for voice interactions without external libraries.
Backend	Node.js & Express	Efficiently serves the static frontend files and hosts the simple chatbot API (/api/chat).
Deployment	Vercel	Seamless, fast deployment of Node.js static and serverless functions (for production scalability).

Export to Sheets
🧭 How to Use Voice Mode
The core of Mivra is the conditional voice mode:

Initial Prompt: On the homepage, select "Yes (Voice Mode)". The system will immediately speak to you, confirming activation.

Myth Buster: The system reads the myth and prompts: "Say 'True' or 'False'."

Period Tracker: Click "Log Entry." The system prompts: "Say 'Log' followed by the date and symptom..." (e.g., "Log October first, heavy flow").

Chatbot: Click the 🎤 Voice Input button. The system prompts: "What is your question?" After you speak, it processes the question and reads the answer aloud.

👥 Contributors
[Your Name/Team Member 1] - Role (e.g., Frontend/UX)

[Team Member 2] - Role (e.g., Backend/API)

[Team Member 3] - Role (e.g., Concept/Design)

License
This project is open source and available under the MIT License.

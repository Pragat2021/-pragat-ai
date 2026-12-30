# AI Voice Assistant

An AI-powered conversational voice assistant built with **React.js, Node.js, Express.js, and Google Gemini API**.

**Talk to AI. Get intelligent responses. Experience natural conversations.**

<p align="center">
  <a href="https://pragat-ai-1.onrender.com/">Live Demo</a> ·
  <a href="https://github.com/Pragat2021/-pragat-ai">Source Code</a>
</p>

---

## Overview

AI Voice Assistant is a full-stack web application that allows users to interact with an AI assistant through text and voice.

Powered by Google's Gemini API, the application generates intelligent responses and provides browser-based voice interaction using speech recognition and speech synthesis.

This project demonstrates practical experience in full-stack development, Generative AI integration, REST API development, and cloud deployment.

## Live Application

**Live Demo:** https://pragat-ai-1.onrender.com/

The application is deployed on Render.

## Key Features

- **AI-Powered Conversations:** Generate intelligent responses using Google Gemini.
- **Voice Interaction:** Communicate with the assistant using microphone input.
- **Text-to-Speech:** Listen to AI-generated responses.
- **Text Chat:** Send messages through an interactive chat interface.
- **English and Hindi Support:** Language selection for voice interaction.
- **Continuous Conversation:** Support for ongoing voice conversations.
- **Responsive Interface:** Web-based interface for different screen sizes.
- **Backend API Integration:** Secure communication between frontend and AI backend.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript (ES6+) |
| Styling | CSS3 |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Gemini SDK | @google/genai |
| Voice Recognition | Web Speech API |
| Speech Output | SpeechSynthesis API |
| API Communication | REST API, Fetch API |
| Environment Variables | dotenv |
| Cross-Origin Support | CORS |
| Deployment | Render |
| Version Control | Git, GitHub |

## System Architecture

The application follows a frontend-backend architecture.

```text
                  USER
                    |
                    v
           React Frontend (Vite)
                    |
             Text / Voice Input
                    |
                    v
            Express Backend API
                    |
                    v
             Google Gemini API
                    |
             AI Generated Response
                    |
                    v
            React Frontend
                    |
             Text / Voice Output
                    |
                    v
                   USER
```

### Application Workflow

1. User enters a message or speaks through the microphone.
2. React frontend captures the user input.
3. Frontend sends the message to the Express backend.
4. Backend processes the request using Google Gemini API.
5. Gemini generates an AI response.
6. Backend sends the response to the frontend.
7. Frontend displays the response and can read it aloud using browser speech synthesis.

## Project Structure

```text
AI Voice Assistant/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

*Note: The structure above is illustrative. Actual files may vary.*

## Getting Started

Follow these steps to run the application locally.

### Prerequisites

- Node.js
- npm
- Google Gemini API key
- Modern browser such as Google Chrome or Microsoft Edge

### 1. Clone the Repository

```bash
git clone https://github.com/Pragat2021/-pragat-ai.git
cd -pragat-ai
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Start the backend server:

```bash
node server.js
```

The backend should be available at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Reference

### Chat Endpoint

**POST** `/api/chat`

Accepts a user message and forwards it to the AI backend.

**Example Request:**

```json
{
  "message": "Hello, introduce yourself."
}
```

The backend communicates with Google Gemini and returns the generated response.

## Security Considerations

- Gemini API credentials are stored in backend environment variables.
- Never commit `.env` files or API keys to GitHub.
- Keep API credentials out of frontend source code.
- Use HTTPS for production communication.
- Configure appropriate CORS restrictions.
- Rotate API keys immediately if they become exposed.

## Future Improvements

- Persistent conversation history.
- User authentication and personalized settings.
- Additional language support.
- Improved voice activity detection.
- Streaming AI responses.
- Better error handling and connection monitoring.
- Automated testing and CI/CD integration.

## What I Learned

Building this project provided practical experience in:

- Developing full-stack applications using React and Node.js.
- Integrating Generative AI through Google Gemini API.
- Creating and consuming REST APIs.
- Implementing browser-based speech recognition.
- Using speech synthesis for voice responses.
- Managing environment variables and API credentials.
- Using Git and GitHub for version control.
- Deploying frontend and backend applications using Render.
- Debugging application integration and deployment issues.

## Author

**Pragat Shukla**

B.Tech — Computer Science and Engineering

Interested in AI Engineering, Full-Stack Development, Cloud Technologies, and Cybersecurity.

- **GitHub:** https://github.com/Pragat2021
- **Project:** AI Voice Assistant

---

*An independent learning and portfolio project focused on building practical Generative AI applications.*

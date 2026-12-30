# AI Voice Assistant

An AI-powered conversational voice assistant built with React, Node.js, Express, and Google Gemini.

**Talk to AI. Get intelligent responses. Experience natural conversations.**

<p align="center">
  <a href="https://pragat-ai-1.onrender.com/">Live Demo</a> ·
  <a href="https://github.com/Pragat2021/-pragat-ai">Source Code</a>
</p>

---

## Overview

AI Voice Assistant is a full-stack web application designed to provide an interactive conversational experience through both text and voice.

The application integrates Google's Gemini AI with browser-based speech recognition and speech synthesis, allowing users to communicate with an AI assistant using natural language.

The project demonstrates practical implementation of frontend development, backend API integration, AI-powered applications, and cloud deployment.

## Live Application

**Try it here:** https://pragat-ai-1.onrender.com/

The application is deployed using Render.

## Key Features

- **AI-Powered Conversations:** Generate intelligent responses using Google Gemini.
- **Voice Interaction:** Speak to the assistant using browser-based speech recognition.
- **Text-to-Speech:** Listen to AI-generated responses.
- **Text Chat:** Communicate through a traditional chat interface.
- **English and Hindi:** Language selection for voice interaction.
- **Continuous Conversation:** Support for ongoing voice conversations.
- **Responsive Interface:** Web-based interface designed for different screen sizes.
- **Secure API Integration:** Gemini API credentials are stored on the backend rather than exposed in frontend code.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Voice Recognition | Web Speech API |
| Speech Output | SpeechSynthesis API |
| API Communication | REST API, Fetch |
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
             Gemini API
                   |
           AI Generated Response
                   |
                   v
          React Frontend
                   |
          Text / Voice Output
```

### How It Works

1. The user enters a message or speaks through the microphone.
2. The frontend captures the input.
3. The frontend sends the message to the Express backend.
4. The backend communicates with Google's Gemini API.
5. Gemini generates a response.
6. The backend returns the response to the frontend.
7. The application displays the response and can read it aloud using browser speech synthesis.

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

*Note: This structure is illustrative. Your actual repository may contain additional files.*

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm
- Google Gemini API key
- Modern browser such as Google Chrome or Microsoft Edge

### 1. Clone the Repository

```bash
git clone https://github.com/Pragat2021/-pragat-ai.git
cd -pragat-ai
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Start the backend:

```bash
node server.js
```

The backend should run at:

```text
http://localhost:5000
```

### 3. Configure the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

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

Example request:

```json
{
  "message": "Hello, introduce yourself."
}
```

The backend processes the request using the Gemini API and returns the generated response.

## Security Considerations

- API credentials are maintained in backend environment variables.
- `.env` files should never be committed to GitHub.
- Frontend requests communicate with the backend API.
- Production deployments should use HTTPS and appropriate CORS restrictions.
- API keys should be rotated immediately if exposed.

## Future Improvements

- Conversation history and persistent chat sessions.
- User authentication and personalized settings.
- More language support.
- Improved voice activity detection.
- Streaming AI responses.
- Better error handling and connection status.
- Automated testing and CI/CD integration.

## What I Learned

Building this project helped me gain practical experience with:

- Developing a full-stack application using React and Node.js.
- Integrating an external Generative AI API.
- Building and consuming REST APIs.
- Implementing browser-based voice recognition and speech synthesis.
- Managing environment variables and API credentials.
- Using Git and GitHub for version control.
- Deploying frontend and backend services on Render.
- Debugging integration and deployment issues.

## Author

**Pragat Shukla**

B.Tech — Computer Science and Engineering

Interested in AI Engineering, Full-Stack Development, Cloud Technologies, and Cybersecurity.

**GitHub:** https://github.com/Pragat2021

---

*This is an independent learning and portfolio project. It is actively developed and may receive new features and improvements.*

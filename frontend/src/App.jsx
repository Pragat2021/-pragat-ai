
import { useState, useRef, useEffect } from "react";
import "./App.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

// Format basic Markdown returned by Gemini
function formatMessage(text) {
  const cleanText = text.replace(/\\([*_`])/g, "$1");

  const parts = cleanText.split(/(\*\*.*?\*\*|\*.*?\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [language, setLanguage] = useState("en-IN");

  const recognitionRef = useRef(null);
  const voiceModeRef = useRef(false);
  const loadingRef = useRef(false);
  const speakingRef = useRef(false);
  const listeningRef = useRef(false);
  const restartTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      voiceModeRef.current = false;

      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
      }

      window.speechSynthesis.cancel();
      recognitionRef.current?.abort();
    };
  }, []);

  // Start microphone listening
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported. Please use Chrome.");
      stopConversation();
      return;
    }

    if (
      !voiceModeRef.current ||
      listeningRef.current ||
      loadingRef.current ||
      speakingRef.current
    ) {
      return;
    }

    try {
      if (!recognitionRef.current) {
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          listeningRef.current = true;
          setListening(true);
        };

        recognition.onresult = (event) => {
          const transcript =
            event.results[event.results.length - 1][0].transcript.trim();

          if (transcript) {
            setMessage(transcript);
            sendText(transcript, true);
          }
        };

        recognition.onerror = (event) => {
          console.error("Speech recognition error:", event.error);

          if (event.error === "not-allowed") {
            alert("Please allow microphone access in Chrome.");
            stopConversation();
          }
        };

        recognition.onend = () => {
          listeningRef.current = false;
          setListening(false);

          if (
            voiceModeRef.current &&
            !loadingRef.current &&
            !speakingRef.current
          ) {
            scheduleListening();
          }
        };

        recognitionRef.current = recognition;
      }

      recognitionRef.current.lang = language;
      recognitionRef.current.start();
    } catch (error) {
      console.error("Could not start microphone:", error);
    }
  };

  // Schedule microphone restart
  const scheduleListening = () => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
    }

    restartTimerRef.current = setTimeout(() => {
      if (
        voiceModeRef.current &&
        !loadingRef.current &&
        !speakingRef.current &&
        !listeningRef.current
      ) {
        startListening();
      }
    }, 350);
  };

  // Stop voice conversation
  const stopConversation = () => {
    voiceModeRef.current = false;
    setVoiceMode(false);

    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }

    speakingRef.current = false;
    setSpeaking(false);

    window.speechSynthesis.cancel();

    recognitionRef.current?.abort();

    listeningRef.current = false;
    setListening(false);
  };

  // Start voice conversation
  const startConversation = () => {
    if (voiceModeRef.current) return;

    voiceModeRef.current = true;
    setVoiceMode(true);

    startListening();
  };

  // Speak AI response
  const speak = (text) => {
    if (!voiceModeRef.current) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = language;
    utterance.rate = 1;
    utterance.pitch = 1;

    speakingRef.current = true;
    setSpeaking(true);

    utterance.onend = () => {
      speakingRef.current = false;
      setSpeaking(false);

      if (voiceModeRef.current && !loadingRef.current) {
        scheduleListening();
      }
    };

    utterance.onerror = (event) => {
      console.error("Speech synthesis error:", event.error);

      speakingRef.current = false;
      setSpeaking(false);

      if (voiceModeRef.current && !loadingRef.current) {
        scheduleListening();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  // Send message to backend
  const sendText = async (text, shouldSpeak = false) => {
    const cleanText = text.trim();

    if (!cleanText || loadingRef.current) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: cleanText,
        sender: "user",
      },
    ]);

    setMessage("");

    loadingRef.current = true;
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: cleanText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || `Server error: ${response.status}`
        );
      }

      const reply =
        data.reply || "I could not generate a response.";

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: reply,
          sender: "assistant",
        },
      ]);

      if (shouldSpeak && voiceModeRef.current) {
        loadingRef.current = false;
        setLoading(false);

        speak(reply);
        return;
      }
    } catch (error) {
      console.error("Chat API error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: `Connection error: ${error.message}`,
          sender: "assistant",
        },
      ]);
    } finally {
      loadingRef.current = false;
      setLoading(false);

      if (
        voiceModeRef.current &&
        !speakingRef.current &&
        !listeningRef.current
      ) {
        scheduleListening();
      }
    }
  };

  // Handle text submission
  const sendMessage = (event) => {
    event.preventDefault();

    if (loadingRef.current) return;

    sendText(message, false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h2>PRAGAT AI</h2>
        <span className="status">● Online</span>
      </header>

      {/* Main content */}
      <main className="main">
        <h1>Hello! I'm PRAGAT AI.</h1>

        <p>Your AI Voice Assistant.</p>

        {/* Assistant logo */}
        <div className="assistant-circle">
          <span>AI</span>
        </div>

        {/* Assistant status */}
        <h3>
          {listening
            ? "Listening..."
            : loading
              ? "Thinking..."
              : speaking
                ? "Speaking..."
                : voiceMode
                  ? "Voice conversation active"
                  : "Ready to listen"}
        </h3>

        <p>
          {voiceMode
            ? "Speak naturally. I'll listen and respond."
            : "Start a voice conversation or type a message."}
        </p>

        {/* Voice controls */}
        <div className="voice-controls">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            disabled={voiceMode}
            aria-label="Voice language"
          >
            <option value="en-IN">English</option>
            <option value="hi-IN">Hindi</option>
          </select>

          {!voiceMode ? (
            <button
              className="mic-button"
              type="button"
              onClick={startConversation}
            >
              🎙️ Start Conversation
            </button>
          ) : (
            <button
              className="mic-button"
              type="button"
              onClick={stopConversation}
            >
              ⏹ Stop Conversation
            </button>
          )}
        </div>

        {/* Chat messages */}
        <section className="chat-area">
          {messages.map((item) => (
            <div
              className={`message ${item.sender}-message`}
              key={item.id}
            >
              <strong>
                {item.sender === "user" ? "You" : "PRAGAT AI"}
              </strong>

              <div style={{ whiteSpace: "pre-wrap" }}>
                {formatMessage(item.text)}
              </div>
            </div>
          ))}

          {loading && (
            <div className="message assistant-message">
              <strong>PRAGAT AI</strong>
              Thinking...
            </div>
          )}
        </section>

        {/* Text input */}
        <form className="input-area" onSubmit={sendMessage}>
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type your message here..."
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;

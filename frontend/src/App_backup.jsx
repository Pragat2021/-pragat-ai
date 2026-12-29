import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();
    if (!text || loading) return;

    const userMessage = {
      id: Date.now(),
      text,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: data.reply,
          sender: "assistant",
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          text: `Connection error: ${error.message}`,
          sender: "assistant",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h2>AI Voice Assistant</h2>
        <span className="status">● Online</span>
      </header>

      <main className="main">
        <h1>Hello! I'm your AI Assistant.</h1>
        <p>How can I help you today?</p>

        <div className="assistant-circle">
          <span>AI</span>
        </div>

        <h3>Ready to listen</h3>
        <p>Click the microphone to start a conversation.</p>

        <button
          className="mic-button"
          type="button"
          title="Voice feature coming soon"
        >
          🎙️
        </button>

        <section className="chat-area">
          {messages.map((item) => (
            <div className={`message ${item.sender}-message`} key={item.id}>
              {item.text}
            </div>
          ))}

          {loading && (
            <div className="message assistant-message">
              Processing your message...
            </div>
          )}
        </section>

        <form className="input-area" onSubmit={sendMessage}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;

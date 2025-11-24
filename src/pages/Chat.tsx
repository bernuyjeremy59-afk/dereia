import { useState, useEffect, useRef } from "react";

interface Message {
  from: "user" | "bot";
  text: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 👉 Ref para hacer scroll automático al final
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Cada vez que cambian los mensajes o el loading, baja al final
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Respuesta simulada de Dere.IA
    setTimeout(() => {
      const botMsg: Message = {
        from: "bot",
        text:
          "📘 Esta es una respuesta simulada de Dere.IA.\n\n" +
          "Luego podemos conectar una IA real para responder preguntas jurídicas.",
      };
      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chat-page">
      <div className="chat-header">
        <h1>Chat Dere.IA</h1>
        <p>Escribe tu consulta jurídica y obtén una respuesta simulada.</p>
      </div>

      <div className="chat-box">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chat-row chat-row-${msg.from}`}
            >
              {msg.from === "bot" && (
                <div className="chat-avatar chat-avatar-bot">⚖️</div>
              )}

              <div
                className={
                  "chat-message chat-message-" +
                  msg.from +
                  " chat-bubble chat-bubble-" +
                  msg.from
                }
              >
                {msg.text}
              </div>

              {msg.from === "user" && (
                <div className="chat-avatar chat-avatar-user">JB</div>
              )}
            </div>
          ))}

          {/* Burbuja de “escribiendo…” */}
          {loading && (
            <div className="chat-row chat-row-bot">
              <div className="chat-avatar chat-avatar-bot">⚖️</div>
              <div className="chat-message chat-message-bot chat-bubble chat-bubble-bot chat-typing">
                Dere.IA está escribiendo
                <span className="typing-dots" />
              </div>
            </div>
          )}

          {/* 👇 Ancla invisible para el scroll automático */}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-row">
          <input
            className="chat-input"
            placeholder="Escribe tu consulta aquí…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="button" onClick={sendMessage}>
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

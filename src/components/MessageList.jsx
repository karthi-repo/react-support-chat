export default function MessageList({ messages }) {
  return (
    <section className="message-list">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`message ${msg.sender === "You" ? "user" : "support"}`}
        >
          <strong>{msg.sender}</strong>
          <span>{msg.text}</span>
        </div>
      ))}
    </section>
  );
}

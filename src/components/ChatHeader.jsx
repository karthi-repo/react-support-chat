export default function ChatHeader({ title, status }) {
  return (
    <header className="chat-header">
      <h1>{title}</h1>
      <p>{status}</p>
    </header>
  );
}

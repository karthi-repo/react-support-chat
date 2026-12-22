import { useState } from "react";
import ChatHeader from "./components/ChatHeader.jsx";
import MessageList from "./components/MessageList.jsx";
import ChatInput from "./components/ChatInput.jsx";

function getSupportReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi")) {
    return "Hello! How can I help you today?";
  }
  if (lower.includes("order")) {
    return "Please share your order ID so we can check its status.";
  }
  if (lower.includes("thank")) {
    return "You're welcome! Happy to help.";
  }
  return "Thank you for reaching out. A support agent will assist you shortly.";
}

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Support",
      text: "Welcome to Customer Support! How can we help you?"
    }
  ]);

  function handleSend(text) {
    const userMessage = { id: Date.now(), sender: "You", text };
    const replyMessage = {
      id: Date.now() + 1,
      sender: "Support",
      text: getSupportReply(text)
    };

    setMessages((prev) => [...prev, userMessage, replyMessage]);
  }

  return (
    <div className="chat-container">
      <ChatHeader title="Customer Support Chat" status="Online" />
      <MessageList messages={messages} />
      <ChatInput onSend={handleSend} />
    </div>
  );
}

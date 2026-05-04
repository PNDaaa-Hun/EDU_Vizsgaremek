import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import FileUploadBar from "../File/FileUploadBar";
import "./TextAndFiles.css";
import SideMenu from "../SideMenu/SideMenu";

function TextAndFiles() {
  const { eventId } = useParams();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatName, setChatName] = useState("Betöltés...");

  const BASE_URL = "https://localhost:7225";

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const res = await api.get(`/Chat/class-messages/${eventId}`);
        setMessages(res.data);
        setChatName(res.data?.[0]?.eventName || `Chat ${eventId}`);
      } catch (err) {
        console.log(err);
      }
    };

    if (eventId) loadMessages();
  }, [eventId]);

  const getFileUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("http")) return url;
    return `${BASE_URL}${url}`;
  };

  // ✏️ SZÖVEG
  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const res = await api.post("/Chat/messages", {
      eventId,
      text: newMessage,
      fileUrl: null,
    });

    setMessages((prev) => [...prev, res.data]);
    setNewMessage("");
  };

  // 📤 FILE
  const handleUpload = async (fileUrl) => {
    const res = await api.post("/Chat/messages", {
      eventId,
      text: "",
      fileUrl,
    });

    setMessages((prev) => [...prev, res.data]);
  };

  return (
  <div className="chat-layout">

    <div className="sidebar">
      <SideMenu />
    </div>

    <div className="chat-wrapper">

      <h3 className="chat-title">{chatName}</h3>

      <div className="messages">
        {messages.map((m, i) => (
          <div className="message" key={m.id || i}>
            {m.text && <p>{m.text}</p>}

            {m.fileUrl && (
              <a href={getFileUrl(m.fileUrl)} target="_blank" rel="noreferrer">
                📎 fájl megnyitása
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="input-area">
        <textarea
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button onClick={sendMessage}>▷</button>
      </div>

      <FileUploadBar onUpload={handleUpload} />

    </div>
  </div>
);
}

export default TextAndFiles;
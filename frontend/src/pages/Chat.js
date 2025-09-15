import React, { useState } from "react";
import { Container, Typography, TextField, Button, Box } from "@mui/material";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const userId = "demo-user"; // Replace with actual user ID from login if available

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { sender: "You", text: input }]);
    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, message: input })
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setMessages(prev => [...prev, { sender: "Counselor", text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "Counselor", text: "Sorry, I couldn't connect to the server. Please try again later." }]);
    }
    setInput("");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h5" gutterBottom>Chat with Counselor</Typography>
      <Box sx={{ border: '1px solid #ccc', height: 200, mb: 2, p: 2, overflowY: 'auto', background: '#fafafa' }}>
        {messages.length === 0 ? (
          <Typography color="textSecondary">No messages yet.</Typography>
        ) : (
          messages.map((msg, idx) => (
            <Typography key={idx} sx={{ mb: 1 }}><b>{msg.sender}:</b> {msg.text}</Typography>
          ))
        )}
      </Box>
      <TextField
        label="Type your message"
        fullWidth
        margin="normal"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") sendMessage(); }}
      />
      <Button variant="contained" color="primary" onClick={sendMessage}>Send</Button>
    </Container>
  );
}

export default Chat;

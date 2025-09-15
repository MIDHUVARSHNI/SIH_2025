// Health check endpoint for frontend connectivity
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
// Add OpenAI integration
const { Configuration, OpenAIApi } = require("openai");
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "YOUR_OPENAI_API_KEY_HERE"; // Replace with your key or set as env var
const openai = new OpenAIApi(new Configuration({ apiKey: OPENAI_API_KEY }));
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const db = require('./db');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/mental_health', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// MongoDB Models
const Appointment = mongoose.model('Appointment', new mongoose.Schema({
  userId: String,
  date: String,
  time: String,
}));

const Chat = mongoose.model('Chat', new mongoose.Schema({
  userId: String,
  message: String,
  timestamp: Date,
}));

const Resource = mongoose.model('Resource', new mongoose.Schema({
  title: String,
  type: String,
  content: String,
}));

// SQL Registration
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  db.run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password],
    function (err) {
      if (err) {
        return res.status(400).json({ success: false, error: 'User already exists.' });
      }
      res.json({ success: true, userId: this.lastID });
    }
  );
});

// SQL Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
    (err, row) => {
      if (err || !row) {
        return res.status(401).json({ success: false });
      }
      res.json({ success: true, user: row });
    }
  );
});

app.get('/api/resources', async (req, res) => {
  const resources = await Resource.find();
  res.json(resources);
});

app.post('/api/appointment', async (req, res) => {
  const { userId, date, time } = req.body;
  const appointment = new Appointment({ userId, date, time });
  await appointment.save();
  res.json({ success: true });
});

// MongoDB Chat

let chatHistory = {};
app.post('/api/chat', async (req, res) => {
  const { userId, message } = req.body;
  const chat = new Chat({ userId, message, timestamp: new Date() });
  await chat.save();

  // If this is the first message, counselor asks how the user is feeling
  if (!chatHistory[userId]) {
    chatHistory[userId] = [];
    const initialBotMsg = "Hello! How are you feeling today?";
    const botChat = new Chat({ userId, message: initialBotMsg, timestamp: new Date() });
    await botChat.save();
    chatHistory[userId].push({ role: "assistant", content: initialBotMsg });
    return res.json({ success: true, reply: initialBotMsg });
  }

  // Add user message to history
  chatHistory[userId].push({ role: "user", content: message });

  // OpenAI NLP for reply, using chat history for context
  let botReply = "I'm here to support you. Can you tell me more about how you're feeling?";
  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a supportive mental health counselor for students. Respond empathetically and helpfully based on the user's emotions. If the user is depressed, offer solutions and encouragement. If happy, celebrate their mood." },
        ...chatHistory[userId],
      ],
      max_tokens: 100
    });
    botReply = completion.data.choices[0].message.content;
  } catch (err) {
    botReply = "Sorry, I'm having trouble responding right now. Please try again later.";
  }

  chatHistory[userId].push({ role: "assistant", content: botReply });
  const botChat = new Chat({ userId, message: botReply, timestamp: new Date() });
  await botChat.save();

  res.json({ success: true, reply: botReply });
});

app.get('/api/chat/:userId', async (req, res) => {
  const chats = await Chat.find({ userId: req.params.userId });
  res.json(chats);
});

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000');
});


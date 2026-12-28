
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();
const mongoose=require('mongoose');
const {datarouter}=require('./Routes/User.Routes');
const { formrouter } = require('./Routes/Form');
const { localDietReply } = require('./lib/localDiet');

const GROQ_MODELS = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

async function groqReply(messages) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not set');
  }

  let lastError;
  for (const model of GROQ_MODELS) {
    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model,
          messages,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 15000
        }
      );
      return response.data.choices?.[0]?.message?.content || 'No reply';
    } catch (error) {
      lastError = error;
      console.error('Groq error:', model, error.response?.data || error.message);
    }
  }
  throw lastError || new Error('Groq API error');
}

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body || {};

  try {
    const reply = await groqReply(Array.isArray(messages) ? messages : []);
    res.json({ reply });
  } catch (error) {
    console.error('Chat fallback:', error.response?.data || error.message);
    res.json({ reply: localDietReply(Array.isArray(messages) ? messages : []) });
  }
});

mongoose.set('bufferCommands', false);

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 }).then(()=>{
    console.log("db connected");
  }).catch((err)=>{
    console.log('Mongo unavailable, using file store:', err.message);
  });
} else {
  console.log('No MONGO_URI set; using file store');
}

app.use('/data',datarouter);

app.use('/form',formrouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

const genAI = new GoogleGenerativeAI(process.env.API_KEY);

app.post('/generate', async (req, res) => {
  try {
    const userPrompt = req.body.prompt;
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    const text = response.text();
    res.json({ text: text });
  } catch (error) {
    console.error(error);
    res.status(500).send('AIとの通信中にエラーが発生しました。');
  }
});

app.listen(port, () => {
  console.log(`サーバーが http://localhost:${port} で起動しました`);
});
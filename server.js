const express = require('express');
const multer = require('multer');
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const app = express();
const upload = multer({ dest: 'uploads/' });

// 🔐 Your credentials
const TELEGRAM_TOKEN = '7945735999:AAET3ceR5a2bLVr4IihG791hYcMbdJhrApI';
const CHAT_ID = '6075690916';

app.post('/upload', upload.single('image'), async (req, res) => {
  const photoPath = req.file.path;

  const form = new FormData();
  form.append('chat_id', CHAT_ID);
  form.append('photo', fs.createReadStream(photoPath));

  try {
    await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendPhoto`, form, {
      headers: form.getHeaders()
    });
    res.send('✅ Image sent to Telegram!');
  } catch (err) {
    console.error('Telegram error:', err.message);
    res.status(500).send('❌ Failed to send image');
  }
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));

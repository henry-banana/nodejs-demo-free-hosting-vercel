const express = require('express');
const app = express();

// Route chính, trả về lời chào
app.get('/', (req, res) => {
  res.send('Chào mừng đến với Node.js API demo trên Vercel!');
});

// Route API, trả về thời gian hiện tại
app.get('/api/time', (req, res) => {
  const currentTime = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  res.json({
    message: 'Bây giờ là:',
    time: currentTime
  });
});

// Export app để Vercel sử dụng
module.exports = app;
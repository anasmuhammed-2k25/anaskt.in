const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic sanity check route
app.get('/api/status', (req, res) => {
  res.json({ status: 'Platform is operational.' });
});

// Mock Contact Route
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and message.' });
  }

  // Here you would typically use nodemailer or a service like SendGrid
  console.log(`[Contact Form Received]`);
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);

  // Mock successful response
  res.status(200).json({ success: true, message: 'Message sent successfully!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

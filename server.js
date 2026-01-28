const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

console.log('Zoho user:', process.env.ZOHO_USER);

const app = express();

// ✅ Explicit CORS configuration
const corsOptions = {
  origin: ["http://localhost:5173", "https://rolud-frontend.vercel.app"],
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
};
app.use(cors(corsOptions));

app.use(express.json());

app.post('/api/send', async (req, res) => {
  const { name, email, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.ZOHO_USER,
      pass: process.env.ZOHO_PASS
    }
  });

  try {
    await transporter.sendMail({
      from: process.env.ZOHO_USER,   // must match Zoho mailbox
      to: process.env.ZOHO_USER,     // send to yourself
      replyTo: email,                // customer’s email
      subject: `ROLUD Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Email error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3001, () => console.log('Backend running on port 3001'));

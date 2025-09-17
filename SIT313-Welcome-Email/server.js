const express = require('express');
const path = require('path');
const cors = require('cors');
const formData = require('form-data');
const Mailgun = require('mailgun.js');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Initialize Mailgun
const mailgun = new Mailgun(formData);
const mg = mailgun.client({
  username: 'api',
  key: process.env.MAILGUN_API_KEY,
  url: 'https://api.mailgun.net'
});

// Middleware
app.use(cors()); // Enable CORS for React frontend
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Route for homepage (keep existing)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Newsletter subscription endpoint (new route for React)
app.post('/api/newsletter/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email is required' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format' 
    });
  }

  const data = {
    from: 'primo21178@gmail.com',
    to: email,
    subject: 'Welcome to DEV@Deakin Newsletter!',
    text: 'Welcome to DEV@Deakin! Thank you for subscribing to our newsletter.',
    html: `
      <h2>Welcome to DEV@Deakin!</h2>
      <p>Thank you for subscribing to our newsletter.</p>
      <p>You'll receive the latest updates about:</p>
      <ul>
        <li>Development tutorials</li>
        <li>Tech industry news</li>
        <li>Community events</li>
        <li>Career opportunities</li>
      </ul>
      <p>Stay tuned for amazing content!</p>
      <br>
      <p>Best regards,<br>The DEV@Deakin Team</p>
    `
  };

  try {
    await mg.messages.create(process.env.MAILGUN_DOMAIN, data);
    res.json({ 
      success: true, 
      message: 'Successfully subscribed! Welcome email sent.' 
    });
  } catch (error) {
    console.error('Mailgun error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again.' 
    });
  }
});

// Keep your existing welcome email route
app.post('/api/welcome-email', async (req, res) => {
  const { recipient } = req.body;

  if (!recipient) {
    return res.status(400).json({ message: 'Recipient email is required', sent: false });
  }

  const data = {
    from: 'primo21178@gmail.com',
    to: recipient,
    subject: 'Welcome to DEV@Deakin',
    text: 'Welcome to DEV@Deakin! Thank you for subscribing.',
    html: '<h1>Welcome!</h1><p>Thank you for joining DEV@Deakin. Stay tuned!</p>'
  };

  try {
    await mg.messages.create(process.env.MAILGUN_DOMAIN, data);
    res.json({ message: 'Welcome email sent successfully!', sent: true });
  } catch (error) {
    console.error('Mailgun error:', error);
    res.status(500).json({ message: 'Error sending email', sent: false });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
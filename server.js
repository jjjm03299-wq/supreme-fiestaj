const express = require('express');

const app = express();
const PORT = process.env.PORT || 5900;

// Middleware to parse JSON bodies
app.use(express.json());

// GET endpoint for test tokens
app.get('/api/test-token', (req, res) => {
  const testTokens = {
    status: 'success',
    tokens: {
      visa: 'tok_visa',
      mastercard: 'tok_mastercard',
      amex: 'tok_amex'
    }
  };

  res.status(200).json(testTokens);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

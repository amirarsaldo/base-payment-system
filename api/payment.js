const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { amount, reference } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  if (!reference || typeof reference !== 'string') {
    return res.status(400).json({ error: 'Invalid reference' });
  }

  res.json({
    message: 'Payment request received',
    amount,
    reference,
  });
});

module.exports = router;

import { Router } from 'express';

export const chatbotRouter = Router();

const faqMap = [
  { key: 'shipping', answer: 'We offer free shipping on orders above INR 2000. Standard delivery is 5-7 business days.' },
  { key: 'return', answer: 'You can return eligible items within 7 days from the delivery date.' },
  { key: 'track', answer: 'Use your order ID in tracking to see real-time location updates.' },
  { key: 'custom', answer: 'Custom orders are available for select artisan products.' },
];

function basicBotReply(message = '') {
  const lower = message.toLowerCase();
  const match = faqMap.find((entry) => lower.includes(entry.key));
  return match ? match.answer : 'I can help with shipping, returns, order tracking, and custom orders.';
}

chatbotRouter.post('/message', async (req, res) => {
  const { message } = req.body || {};
  if (!message) {
    return res.status(400).json({ message: 'message is required' });
  }

  const useAi = String(process.env.USE_AI_BOT || 'false') === 'true';

  if (!useAi) {
    return res.json({ source: 'basic', reply: basicBotReply(message) });
  }

  return res.json({
    source: 'ai-fallback',
    reply: basicBotReply(message),
    note: 'Set OPENAI_API_KEY and implement provider client for full AI support.',
  });
});

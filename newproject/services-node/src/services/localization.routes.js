import { Router } from 'express';

export const localizationRouter = Router();

const dictionary = {
  en: {
    greeting: 'Welcome',
    chatbot_title: 'Chat Support',
    shipping: 'Shipping policy',
  },
  te: {
    greeting: 'స్వాగతం',
    chatbot_title: 'చాట్ సహాయం',
    shipping: 'షిప్పింగ్ విధానం',
  },
  hi: {
    greeting: 'स्वागत है',
    chatbot_title: 'चैट सहायता',
    shipping: 'शिपिंग नीति',
  },
  ta: {
    greeting: 'வரவேற்கிறோம்',
    chatbot_title: 'அரட்டை உதவி',
    shipping: 'கப்பல் கொள்கை',
  },
};

localizationRouter.get('/languages', (_req, res) => {
  res.json({
    default: 'en',
    supported: ['en', 'te', 'hi', 'ta'],
  });
});

localizationRouter.get('/content', (req, res) => {
  const lang = String(req.query.lang || 'en');
  const payload = dictionary[lang] || dictionary.en;
  res.json({ lang: dictionary[lang] ? lang : 'en', content: payload });
});

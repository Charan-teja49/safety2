import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRouter } from './services/auth.routes.js';
import { chatbotRouter } from './services/chatbot.routes.js';
import { trackingRouter } from './services/tracking.routes.js';
import { localizationRouter } from './services/localization.routes.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5001);

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*', credentials: true }));
app.use(express.json());

app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'services-node' });
});

app.use('/api/auth', authRouter);
app.use('/api/chatbot', chatbotRouter);
app.use('/api/tracking', trackingRouter);
app.use('/api/localization', localizationRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Node microservices listening on port ${PORT}`);
});

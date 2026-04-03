import { Router } from 'express';
import {
  addSubscriber,
  getOrderLocation,
  removeSubscriber,
  setOrderLocation,
} from './tracking.store.js';

export const trackingRouter = Router();

trackingRouter.post('/orders/:orderId/location', (req, res) => {
  const { orderId } = req.params;
  const { lat, lng, status } = req.body || {};

  if (typeof lat !== 'number' || typeof lng !== 'number') {
    return res.status(400).json({ message: 'lat and lng as numbers are required' });
  }

  const location = {
    lat,
    lng,
    status: status || 'IN_TRANSIT',
    provider: process.env.MAP_PROVIDER || 'mapbox',
  };

  setOrderLocation(orderId, location);
  return res.json({ message: 'Location updated', orderId, location });
});

trackingRouter.get('/orders/:orderId', (req, res) => {
  const { orderId } = req.params;
  const location = getOrderLocation(orderId);
  return res.json({ orderId, location });
});

trackingRouter.get('/orders/:orderId/stream', (req, res) => {
  const { orderId } = req.params;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  addSubscriber(orderId, res);

  const current = getOrderLocation(orderId);
  if (current) {
    res.write(`data: ${JSON.stringify({ orderId, location: current, timestamp: Date.now() })}\n\n`);
  }

  req.on('close', () => {
    removeSubscriber(orderId, res);
    res.end();
  });
});

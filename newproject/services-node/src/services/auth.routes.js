import { Router } from 'express';
import { setOtp, verifyOtp } from './auth.store.js';

export const authRouter = Router();

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

authRouter.post('/send-otp', (req, res) => {
  const { email, mobile } = req.body || {};
  const identifier = email || mobile;

  if (!identifier) {
    return res.status(400).json({ message: 'email or mobile is required' });
  }

  const otp = generateOtp();
  const ttl = Number(process.env.OTP_TTL_MS || 300000);
  setOtp(identifier, otp, ttl);

  return res.json({
    message: 'OTP sent successfully',
    identifier,
    otpPreview: otp,
    expiresInMs: ttl,
  });
});

authRouter.post('/verify-otp', (req, res) => {
  const { email, mobile, otp } = req.body || {};
  const identifier = email || mobile;

  if (!identifier || !otp) {
    return res.status(400).json({ message: 'identifier and otp are required' });
  }

  const result = verifyOtp(identifier, otp);
  if (!result.ok) {
    return res.status(400).json(result);
  }

  return res.json({
    ...result,
    token: `mock-jwt-${Date.now()}`,
    user: { identifier },
  });
});

const otpStore = new Map();

export function setOtp(identifier, otp, ttlMs) {
  otpStore.set(identifier, {
    otp,
    expiresAt: Date.now() + ttlMs,
  });
}

export function verifyOtp(identifier, otp) {
  const record = otpStore.get(identifier);
  if (!record) {
    return { ok: false, message: 'OTP not found. Please request a new OTP.' };
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(identifier);
    return { ok: false, message: 'OTP expired. Please request a new OTP.' };
  }

  if (record.otp !== otp) {
    return { ok: false, message: 'Invalid OTP.' };
  }

  otpStore.delete(identifier);
  return { ok: true, message: 'OTP verified successfully.' };
}

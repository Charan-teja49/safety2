# Node Microservices

## Features
- OTP authentication via email/mobile
  - `POST /api/auth/send-otp`
  - `POST /api/auth/verify-otp`
- Chatbot support API
  - `POST /api/chatbot/message`
- Real-time tracking
  - `POST /api/tracking/orders/:orderId/location`
  - `GET /api/tracking/orders/:orderId`
  - `GET /api/tracking/orders/:orderId/stream` (SSE)
- Localization API
  - `GET /api/localization/languages`
  - `GET /api/localization/content?lang=en|te|hi|ta`

## Run
1. Copy `.env.example` to `.env`
2. Install and run:
   ```bash
   npm install
   npm run dev
   ```

Base URL: `http://localhost:5001/api`


# Full-Stack Ecommerce Workspace

This workspace now contains:

- React frontend (existing app)
- Spring Boot main backend (`backend-spring`)
- Node microservices backend (`services-node`)
- MySQL schema and seed data (inside Spring resources)

## Architecture

### 1) Spring Boot Main Service
Path: `backend-spring/`

Implemented:
- Product CRUD APIs
- Cart APIs
- Order placement APIs
- Order history APIs
- Top selling products (`total_sales`)
- Top rated products (`rating`)
- 7-day return request validation
- Layered architecture (`controller`, `service`, `repository`)
- Global exception handling with DTO responses
- CORS configuration
- MySQL integration

### 2) Node Microservices
Path: `services-node/`

Implemented:
- OTP auth APIs
  - `POST /api/auth/send-otp`
  - `POST /api/auth/verify-otp`
- Chatbot API
  - `POST /api/chatbot/message`
- Real-time tracking APIs
  - `POST /api/tracking/orders/:orderId/location`
  - `GET /api/tracking/orders/:orderId`
  - `GET /api/tracking/orders/:orderId/stream` (SSE)
- Localization APIs
  - `GET /api/localization/languages`
  - `GET /api/localization/content?lang=en|te|hi|ta`

### 3) MySQL Schema
Defined in:
- `backend-spring/src/main/resources/schema.sql`

Tables included:
- `users`
- `products` (includes `rating`, `total_sales`)
- `carts`
- `cart_items`
- `orders`
- `order_items` (includes `return_status`)

## Frontend Enhancements

Implemented in existing React app:
- Draggable floating chatbot
- Chatbot API integration with fallback logic
- Localization context with language switcher (`en`, `te`, `hi`, `ta`)
- Tracking hook + map visualization card on order confirmation
- API utility layer for Spring and Node services

## Run Instructions

### Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 20+
- MySQL 8+

### A) Start Spring Boot
1. Configure MySQL credentials in `backend-spring/src/main/resources/application.yml`
2. Start MySQL
3. Run:

```bash
cd backend-spring
mvn spring-boot:run
```

Spring API: `http://localhost:8080/api`

### B) Start Node Microservices
1. Create env file:

```bash
cd services-node
copy .env.example .env
```

2. Install and run:

```bash
npm install
npm run dev
```

Node API: `http://localhost:5001/api`

### C) Start Frontend

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Frontend Runtime Configuration (Optional)

To override default API URLs at runtime, set globals before app bootstrap:

- `window.__SPRING_API_URL__`
- `window.__NODE_API_URL__`
- `window.__MAPBOX_TOKEN__`

If no Mapbox token is provided, tracking falls back to Google Maps embed.
  
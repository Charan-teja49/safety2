export interface ApiEnvelope<T> {
  message?: string;
  data: T;
}

const appConfig = globalThis as { __SPRING_API_URL__?: string; __NODE_API_URL__?: string };
const viteEnv = ((import.meta as unknown as { env?: Record<string, string | undefined> }).env) || {};

const SPRING_BASE =
  viteEnv.VITE_SPRING_API_URL ||
  appConfig.__SPRING_API_URL__ ||
  'http://localhost:8080/api';

const NODE_BASE =
  viteEnv.VITE_NODE_API_URL ||
  appConfig.__NODE_API_URL__ ||
  'http://localhost:5001/api';

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(errBody || `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  spring: {
    getTopSellingProducts: () => requestJson<ApiEnvelope<unknown[]>>(`${SPRING_BASE}/products/top-selling`),
    getTopRatedProducts: () => requestJson<ApiEnvelope<unknown[]>>(`${SPRING_BASE}/products/top-rated`),
    getOrderHistory: (userId: number) => requestJson<ApiEnvelope<unknown[]>>(`${SPRING_BASE}/orders/history/${userId}`),
  },
  node: {
    sendOtp: (payload: { email?: string; mobile?: string }) =>
      requestJson(`${NODE_BASE}/auth/send-otp`, { method: 'POST', body: JSON.stringify(payload) }),
    verifyOtp: (payload: { email?: string; mobile?: string; otp: string }) =>
      requestJson(`${NODE_BASE}/auth/verify-otp`, { method: 'POST', body: JSON.stringify(payload) }),
    chatbotMessage: (message: string) =>
      requestJson<{ source: string; reply: string }>(`${NODE_BASE}/chatbot/message`, {
        method: 'POST',
        body: JSON.stringify({ message }),
      }),
    localizationContent: (lang: string) =>
      requestJson<{ lang: string; content: Record<string, string> }>(`${NODE_BASE}/localization/content?lang=${lang}`),
    getTracking: (orderId: string) => requestJson<{ orderId: string; location: TrackingLocation | null }>(`${NODE_BASE}/tracking/orders/${orderId}`),
    updateTrackingLocation: (orderId: string, payload: { lat: number; lng: number; status?: string }) =>
      requestJson(`${NODE_BASE}/tracking/orders/${orderId}/location`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    trackingStreamUrl: (orderId: string) => `${NODE_BASE}/tracking/orders/${orderId}/stream`,
  },
};

export interface TrackingLocation {
  lat: number;
  lng: number;
  status: string;
  provider: string;
}

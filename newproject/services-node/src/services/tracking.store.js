const orderLocations = new Map();
const subscribers = new Map();

export function setOrderLocation(orderId, location) {
  orderLocations.set(orderId, location);
  const listeners = subscribers.get(orderId) || [];
  const payload = `data: ${JSON.stringify({ orderId, location, timestamp: Date.now() })}\n\n`;
  listeners.forEach((res) => res.write(payload));
}

export function getOrderLocation(orderId) {
  return orderLocations.get(orderId) || null;
}

export function addSubscriber(orderId, res) {
  const current = subscribers.get(orderId) || [];
  subscribers.set(orderId, [...current, res]);
}

export function removeSubscriber(orderId, res) {
  const current = subscribers.get(orderId) || [];
  subscribers.set(orderId, current.filter((client) => client !== res));
}

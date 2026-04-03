import { useEffect, useMemo, useState } from 'react';
import { api, type TrackingLocation } from '../lib/api';

export function useOrderTracking(orderId?: string) {
  const [location, setLocation] = useState<TrackingLocation | null>(null);

  useEffect(() => {
    if (!orderId) return;

    api.node.getTracking(orderId).then((response) => {
      if (response.location) setLocation(response.location);
    }).catch(() => {
      setLocation(null);
    });

    const stream = new EventSource(api.node.trackingStreamUrl(orderId));
    stream.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as { location: TrackingLocation };
        setLocation(parsed.location);
      } catch {
        // ignore malformed stream payloads
      }
    };

    stream.onerror = () => {
      stream.close();
    };

    return () => stream.close();
  }, [orderId]);

  const mapEmbedUrl = useMemo(() => {
    if (!location) return null;

    if (location.provider === 'mapbox') {
      const mapboxToken = (globalThis as { __MAPBOX_TOKEN__?: string }).__MAPBOX_TOKEN__;
      if (mapboxToken) {
        return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-s+f74e4e(${location.lng},${location.lat})/${location.lng},${location.lat},12,0/700x300?access_token=${mapboxToken}`;
      }
    }

    return `https://www.google.com/maps?q=${location.lat},${location.lng}&z=13&output=embed`;
  }, [location]);

  return { location, mapEmbedUrl };
}

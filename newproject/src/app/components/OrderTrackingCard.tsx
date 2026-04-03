import { Card, CardContent } from './ui/card';
import { useOrderTracking } from '../hooks/useOrderTracking';

export function OrderTrackingCard({ orderId }: { orderId: string }) {
  const { location, mapEmbedUrl } = useOrderTracking(orderId);

  return (
    <Card className="mb-6">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-semibold">Live Order Tracking</h3>

        {location ? (
          <>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Status: <span className="font-medium text-gray-900 dark:text-white">{location.status}</span>
            </p>
            {mapEmbedUrl && (
              <iframe
                title="Order tracking map"
                src={mapEmbedUrl}
                className="h-64 w-full rounded border"
                loading="lazy"
              />
            )}
          </>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Tracking updates will appear here when courier location is available.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

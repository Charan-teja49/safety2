import { useParams, useNavigate } from 'react-router';
import { CustomerNav } from '../../components/CustomerNav';
import { Footer } from '../../components/Footer';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { CheckCircle2, Package } from 'lucide-react';
import { OrderTrackingCard } from '../../components/OrderTrackingCard';

export function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <CustomerNav showBack />

      <div className="max-w-2xl mx-auto px-4 py-12 flex-1">
        <div className="text-center mb-8">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Thank you for your purchase
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                <p className="text-xl font-bold">{orderId}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Estimated Delivery
                </p>
                <p className="font-semibold">
                  {estimatedDelivery.toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Your order will be shipped within 1-2 business days</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {orderId && <OrderTrackingCard orderId={orderId} />}

        <div className="flex gap-4">
          <Button onClick={() => navigate('/customer/profile')} className="flex-1">
            Track Order
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/customer/home')}
            className="flex-1"
          >
            Continue Shopping
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

import { CustomerNav } from '../../components/CustomerNav';
import { Footer } from '../../components/Footer';
import { Chatbot } from '../../components/Chatbot';
import { useCart } from '../../contexts/CartContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../../components/common/ImageWithFallback';
import { useState } from 'react';

export function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const deliveryCharges = subtotal > 2000 ? 0 : 50;
  const total = subtotal + deliveryCharges;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <CustomerNav showBack />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <Button onClick={() => navigate('/customer/home')}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <CustomerNav showBack />

      <div className="max-w-7xl mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <Card key={product.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3
                        className="font-semibold mb-1 cursor-pointer hover:text-orange-600"
                        onClick={() => navigate(`/customer/product/${product.id}`)}
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        by {product.artisanName}
                      </p>
                      <p className="font-bold">₹{product.price.toLocaleString()}</p>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(product.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          disabled={quantity >= product.stock}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <p className="font-bold">
                        ₹{(product.price * quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                    <span className="font-semibold">
                      {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                    </span>
                  </div>
                  {deliveryCharges > 0 && (
                    <p className="text-sm text-gray-500">
                      Add ₹{(2000 - subtotal).toLocaleString()} more for free delivery
                    </p>
                  )}
                </div>

                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="mb-2"
                  />
                  <Button variant="outline" className="w-full">
                    Apply Coupon
                  </Button>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => navigate('/customer/checkout')}
                >
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
      <Chatbot />
    </div>
  );
}

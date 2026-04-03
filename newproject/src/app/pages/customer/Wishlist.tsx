import { CustomerNav } from '../../components/CustomerNav';
import { Footer } from '../../components/Footer';
import { Chatbot } from '../../components/Chatbot';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCart } from '../../contexts/CartContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Trash2, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../../components/common/ImageWithFallback';
import { toast } from 'sonner';

export function Wishlist() {
  const navigate = useNavigate();
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product: any) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success('Moved to cart!');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <CustomerNav showBack />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
            <Button onClick={() => navigate('/customer/home')}>
              Explore Products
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
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((product) => (
            <Card key={product.id}>
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-lg cursor-pointer"
                  onClick={() => navigate(`/customer/product/${product.id}`)}
                />
              </div>
              <CardContent className="p-4">
                <h3
                  className="font-semibold mb-1 cursor-pointer hover:text-orange-600"
                  onClick={() => navigate(`/customer/product/${product.id}`)}
                >
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  by {product.artisanName}
                </p>
                <p className="text-lg font-bold mb-4">
                  ₹{product.price.toLocaleString()}
                </p>

                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Move to Cart
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      removeFromWishlist(product.id);
                      toast.success('Removed from wishlist');
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
      <Chatbot />
    </div>
  );
}

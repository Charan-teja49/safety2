import { Star, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Product } from '../data/mockData';
import { useNavigate } from 'react-router';
import { useWishlist } from '../contexts/WishlistContext';
import { ImageWithFallback } from './common/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-all group"
      onClick={() => navigate(`/customer/product/${product.id}`)}
    >
      <div className="relative">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 rounded-full ${
            inWishlist ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white/80 hover:bg-white'
          }`}
          onClick={handleWishlistToggle}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </Button>
        {product.featured && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Featured
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          by {product.artisanName}
        </p>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviews.length})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-gray-500">{product.region}</span>
        </div>
      </CardContent>
    </Card>
  );
}

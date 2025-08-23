import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Perfume } from '@/data/perfumes';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  perfume: Perfume;
  className?: string;
  showQuickAdd?: boolean;
}

export function ProductCard({ perfume, className = '', showQuickAdd = true }: ProductCardProps) {
  const { addItem, isInCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(perfume);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Wishlist functionality would go here
  };

  return (
    <motion.div
      className={className}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/product/${perfume.id}`}>
        <Card className="group cursor-pointer h-full luxury-shadow hover:luxury-shadow-lg transition-all duration-300">
          <CardHeader className="p-0">
            <div className="relative overflow-hidden rounded-t-lg">
              <img
                src={perfume.image}
                alt={perfume.name}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {perfume.originalPrice && (
                  <Badge variant="destructive" className="pulse-glow">
                    Sale
                  </Badge>
                )}
                {perfume.isLimited && (
                  <Badge className="bg-primary/90 pulse-glow">
                    Limited Edition
                  </Badge>
                )}
              </div>

              {/* Wishlist Button */}
              <div className="absolute top-4 right-4">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 bg-white/90 hover:bg-white transition-all duration-200"
                  onClick={handleToggleWishlist}
                >
                  <Heart className="h-4 w-4 transition-colors hover:text-red-500" />
                </Button>
              </div>

              {/* Quick Add Overlay */}
              {showQuickAdd && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button
                      size="sm"
                      onClick={handleAddToCart}
                      disabled={isInCart(perfume.id)}
                      className="bg-white text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      {isInCart(perfume.id) ? 'In Cart' : 'Quick Add'}
                    </Button>
                  </motion.div>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-4">
            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-medium">{perfume.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({perfume.reviewCount.toLocaleString()})
              </span>
            </div>

            {/* Product Info */}
            <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
              {perfume.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">{perfume.brand}</p>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
              {perfume.scentFamily} • {perfume.size}
            </p>

            {/* Pricing */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {perfume.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${perfume.originalPrice}
                  </span>
                )}
                <span className="font-bold text-lg text-primary">
                  ${perfume.price}
                </span>
              </div>
              
              {!perfume.inStock && (
                <Badge variant="secondary" className="text-xs">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Scent Notes Preview */}
            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="text-xs text-muted-foreground">
                <span className="font-medium">Top:</span> {perfume.scentNotes.top.slice(0, 2).join(', ')}
                {perfume.scentNotes.top.length > 2 && '...'}
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
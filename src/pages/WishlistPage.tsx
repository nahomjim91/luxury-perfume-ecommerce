import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function WishlistPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-8">My Wishlist</h1>
        </motion.div>

        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Heart className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
          <h2 className="font-serif text-2xl font-bold mb-4">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Save your favorite fragrances here to purchase them later or share with others.
          </p>
          <Button size="lg" asChild>
            <a href="/catalog">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Explore Fragrances
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
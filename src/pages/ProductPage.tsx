import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Heart, ShoppingBag, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { perfumes } from '@/data/perfumes';
import { useCart } from '@/contexts/CartContext';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('50ml');
  const { addItem, isInCart } = useCart();

  const perfume = perfumes.find(p => p.id === id);

  if (!perfume) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate('/catalog')}>
            Back to Catalog
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(perfume, quantity, selectedSize);
  };

  const sizes = ['30ml', '50ml', '100ml'];
  const sizePrice = {
    '30ml': perfume.price * 0.6,
    '50ml': perfume.price,
    '100ml': perfume.price * 1.8
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="sticky top-24">
              <div className="aspect-square rounded-2xl overflow-hidden luxury-shadow-lg">
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                {perfume.originalPrice && (
                  <Badge variant="destructive">Sale</Badge>
                )}
                {perfume.isLimited && (
                  <Badge className="bg-primary/90">Limited Edition</Badge>
                )}
              </div>
              <h1 className="font-serif text-4xl font-bold mb-2">{perfume.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">{perfume.brand}</p>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-semibold">{perfume.rating}</span>
                  <span className="text-muted-foreground">({perfume.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                {perfume.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${perfume.originalPrice}
                  </span>
                )}
                <span className="text-3xl font-bold text-primary">
                  ${sizePrice[selectedSize as keyof typeof sizePrice]}
                </span>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold mb-3">Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    onClick={() => setSelectedSize(size)}
                    className="h-12"
                  >
                    <div className="text-center">
                      <div className="font-semibold">{size}</div>
                      <div className="text-xs">${sizePrice[size as keyof typeof sizePrice]}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={isInCart(perfume.id)}
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                {isInCart(perfume.id) ? 'Added to Cart' : 'Add to Cart'}
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">Orders over $150</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Authentic</p>
                <p className="text-xs text-muted-foreground">100% guaranteed</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">Money back guarantee</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="notes">Scent Notes</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {perfume.description}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Scent Family</h4>
                      <p className="text-muted-foreground">{perfume.scentFamily}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Longevity</h4>
                      <p className="text-muted-foreground">{perfume.longevity}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notes" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Top Notes</h4>
                      <div className="flex flex-wrap gap-2">
                        {perfume.scentNotes.top.map((note) => (
                          <Badge key={note} variant="secondary">
                            {note}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Middle Notes</h4>
                      <div className="flex flex-wrap gap-2">
                        {perfume.scentNotes.middle.map((note) => (
                          <Badge key={note} variant="secondary">
                            {note}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Base Notes</h4>
                      <div className="flex flex-wrap gap-2">
                        {perfume.scentNotes.base.map((note) => (
                          <Badge key={note} variant="secondary">
                            {note}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Launch Year</h4>
                      <p className="text-muted-foreground">{perfume.launchYear || 'N/A'}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Category</h4>
                      <p className="text-muted-foreground capitalize">{perfume.category}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Sillage</h4>
                      <p className="text-muted-foreground">{perfume.sillage}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Availability</h4>
                      <p className="text-muted-foreground">
                        {perfume.inStock ? 'In Stock' : 'Out of Stock'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center text-muted-foreground">
                    <p>Reviews feature coming soon...</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Sparkles, Crown, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { perfumes, brands } from '@/data/perfumes';
import { useCart } from '@/contexts/CartContext';

export function HomePage() {
  const [currentHero, setCurrentHero] = useState(0);
  const { addItem, isInCart } = useCart();

  const heroProducts = perfumes.slice(0, 3);
  const featuredProducts = perfumes.filter(p => p.rating >= 4.6).slice(0, 8);
  const limitedProducts = perfumes.filter(p => p.isLimited);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = (perfume: typeof perfumes[0]) => {
    addItem(perfume);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden animated-bg">
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/80" />
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Hero Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 bg-card/50 backdrop-blur-sm rounded-full px-6 py-3 border border-border/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Luxury Fragrance Collection</span>
              </motion.div>

              <motion.h1
                className="font-serif text-5xl lg:text-7xl font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                Discover Your
                <br />
                <span className="luxury-text-gradient">Signature</span>
                <br />
                Scent
              </motion.h1>

              <motion.p
                className="text-xl text-muted-foreground max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                Immerse yourself in the world of luxury fragrances. From timeless classics to modern masterpieces, 
                find the perfect scent that tells your story.
              </motion.p>

              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <Button size="lg" className="group" asChild>
                  <Link to="/catalog">
                    Explore Collection
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="backdrop-blur-sm" asChild>
                  <Link to="/catalog/limited">Limited Edition</Link>
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="flex gap-8 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                <div>
                  <div className="text-2xl font-bold text-primary">250+</div>
                  <div className="text-sm text-muted-foreground">Premium Fragrances</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Luxury Brands</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Product Showcase */}
            <motion.div
              className="relative h-96 lg:h-full flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHero}
                  className="relative"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="relative float pulse-glow">
                    <img
                      src={heroProducts[currentHero].image}
                      alt={heroProducts[currentHero].name}
                      className="w-64 h-80 object-cover rounded-2xl luxury-shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="font-serif text-2xl font-bold">{heroProducts[currentHero].name}</h3>
                      <p className="text-white/80">{heroProducts[currentHero].brand}</p>
                      <p className="text-xl font-bold mt-2">${heroProducts[currentHero].price}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Hero Navigation Dots */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                {heroProducts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentHero(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentHero ? 'bg-primary w-8' : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-4">
              Luxury <span className="luxury-text-gradient">Brands</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We partner with the world's most prestigious fragrance houses to bring you unparalleled quality and craftsmanship.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.id}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                      <Crown className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{brand.name}</h3>
                    <p className="text-sm text-muted-foreground">Since {brand.founded}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-4">
              Best <span className="luxury-text-gradient">Sellers</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most loved fragrances, chosen by fragrance enthusiasts worldwide for their exceptional quality and captivating scents.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((perfume, index) => (
              <motion.div
                key={perfume.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover-lift cursor-pointer h-full">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={perfume.image}
                        alt={perfume.name}
                        className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        {perfume.originalPrice && (
                          <Badge variant="destructive">Sale</Badge>
                        )}
                        {perfume.isLimited && (
                          <Badge className="bg-primary/90 ml-2">Limited</Badge>
                        )}
                      </div>
                      <div className="absolute top-4 right-4">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                        <Button 
                          size="sm"
                          onClick={() => handleAddToCart(perfume)}
                          disabled={isInCart(perfume.id)}
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          {isInCart(perfume.id) ? 'In Cart' : 'Add to Cart'}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{perfume.rating}</span>
                      <span className="text-xs text-muted-foreground">({perfume.reviewCount})</span>
                    </div>
                    <h3 className="font-semibold mb-1">{perfume.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{perfume.brand}</p>
                    <div className="flex items-center gap-2">
                      {perfume.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${perfume.originalPrice}
                        </span>
                      )}
                      <span className="font-bold text-primary">${perfume.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Button size="lg" variant="outline" asChild>
              <Link to="/catalog">
                View All Fragrances
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Limited Edition Section */}
      {limitedProducts.length > 0 && (
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl font-bold mb-4">
                Limited <span className="luxury-text-gradient">Edition</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Exclusive fragrances available for a limited time only. Don't miss your chance to own these rare and extraordinary scents.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {limitedProducts.map((perfume, index) => (
                <motion.div
                  key={perfume.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group hover-lift cursor-pointer luxury-shadow">
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={perfume.image}
                          alt={perfume.name}
                          className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-primary pulse-glow">Limited Edition</Badge>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                          <Button size="sm" asChild>
                            <Link to={`/product/${perfume.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="text-sm font-medium">{perfume.rating}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-1">{perfume.name}</h3>
                      <p className="text-muted-foreground mb-3">{perfume.brand}</p>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{perfume.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xl text-primary">${perfume.price}</span>
                        <Button 
                          size="sm"
                          onClick={() => handleAddToCart(perfume)}
                          disabled={isInCart(perfume.id)}
                        >
                          {isInCart(perfume.id) ? 'In Cart' : 'Add to Cart'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 luxury-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6">
              Find Your Perfect Fragrance
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
              Take our personalized scent quiz to discover fragrances that match your style and preferences.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/scent-quiz">
                Start Scent Quiz
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
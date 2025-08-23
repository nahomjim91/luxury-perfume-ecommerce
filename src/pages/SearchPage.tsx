import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, Heart, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { perfumes } from '@/data/perfumes';
import { useCart } from '@/contexts/CartContext';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState(perfumes);
  const { addItem, isInCart } = useCart();

  useEffect(() => {
    const searchQuery = query.toLowerCase().trim();
    if (searchQuery) {
      const filtered = perfumes.filter(perfume =>
        perfume.name.toLowerCase().includes(searchQuery) ||
        perfume.brand.toLowerCase().includes(searchQuery) ||
        perfume.description.toLowerCase().includes(searchQuery) ||
        perfume.scentFamily.toLowerCase().includes(searchQuery) ||
        perfume.scentNotes.top.some(note => note.toLowerCase().includes(searchQuery)) ||
        perfume.scentNotes.middle.some(note => note.toLowerCase().includes(searchQuery)) ||
        perfume.scentNotes.base.some(note => note.toLowerCase().includes(searchQuery))
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  const handleAddToCart = (perfume: typeof perfumes[0]) => {
    addItem(perfume);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-8">Search Fragrances</h1>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, brand, notes, or description..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 h-12 text-lg"
            />
          </form>
        </motion.div>

        {query && (
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground">
              {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
            </p>
          </motion.div>
        )}

        {results.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {results.map((perfume, index) => (
              <motion.div
                key={perfume.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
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
          </motion.div>
        ) : query && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No fragrances found</h3>
            <p className="text-muted-foreground">
              Try searching with different keywords or browse our catalog
            </p>
          </motion.div>
        )}

        {!query && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Start searching</h3>
            <p className="text-muted-foreground">
              Enter a fragrance name, brand, or scent notes to find your perfect fragrance
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
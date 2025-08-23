import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Grid, List, Star, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { perfumes, brands, scentFamilies, categories } from '@/data/perfumes';
import { useCart } from '@/contexts/CartContext';

export function CatalogPage() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredPerfumes, setFilteredPerfumes] = useState(perfumes);
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedScents, setSelectedScents] = useState<string[]>([]);
  const { addItem, isInCart } = useCart();

  useEffect(() => {
    let filtered = [...perfumes];

    // Filter by category
    if (category && category !== 'all') {
      if (category === 'limited') {
        filtered = filtered.filter(p => p.isLimited);
      } else {
        filtered = filtered.filter(p => p.category === category);
      }
    }

    // Filter by price range
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    // Filter by scent families
    if (selectedScents.length > 0) {
      filtered = filtered.filter(p => selectedScents.includes(p.scentFamily));
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredPerfumes(filtered);
  }, [category, priceRange, selectedBrands, selectedScents, sortBy]);

  const handleBrandChange = (brand: string, checked: boolean) => {
    if (checked) {
      setSelectedBrands([...selectedBrands, brand]);
    } else {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    }
  };

  const handleScentChange = (scent: string, checked: boolean) => {
    if (checked) {
      setSelectedScents([...selectedScents, scent]);
    } else {
      setSelectedScents(selectedScents.filter(s => s !== scent));
    }
  };

  const handleAddToCart = (perfume: typeof perfumes[0]) => {
    addItem(perfume);
  };

  const currentCategory = categories.find(c => c.id === category);
  const pageTitle = currentCategory ? currentCategory.name : 'All Fragrances';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/30">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl font-bold mb-2">{pageTitle}</h1>
            <p className="text-muted-foreground">
              {filteredPerfumes.length} fragrances available
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <motion.div
            className="w-64 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <h3 className="font-semibold flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </h3>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Price Range */}
                <div>
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={500}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                {/* Brands */}
                <div>
                  <h4 className="font-medium mb-3">Brands</h4>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <div key={brand.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={brand.id}
                          checked={selectedBrands.includes(brand.name)}
                          onCheckedChange={(checked) => 
                            handleBrandChange(brand.name, checked as boolean)
                          }
                        />
                        <label htmlFor={brand.id} className="text-sm">
                          {brand.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scent Families */}
                <div>
                  <h4 className="font-medium mb-3">Scent Family</h4>
                  <div className="space-y-2">
                    {scentFamilies.map((scent) => (
                      <div key={scent} className="flex items-center space-x-2">
                        <Checkbox
                          id={scent}
                          checked={selectedScents.includes(scent)}
                          onCheckedChange={(checked) => 
                            handleScentChange(scent, checked as boolean)
                          }
                        />
                        <label htmlFor={scent} className="text-sm">
                          {scent}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <motion.div
              className="flex items-center justify-between mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {filteredPerfumes.map((perfume, index) => (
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
                          className={`object-cover transition-transform group-hover:scale-105 ${
                            viewMode === 'grid' ? 'w-full h-64' : 'w-32 h-32'
                          }`}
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
                        {viewMode === 'grid' && (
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
                        )}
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
                      {viewMode === 'list' && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{perfume.description}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {perfume.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${perfume.originalPrice}
                            </span>
                          )}
                          <span className="font-bold text-primary">${perfume.price}</span>
                        </div>
                        {viewMode === 'list' && (
                          <Button 
                            size="sm"
                            onClick={() => handleAddToCart(perfume)}
                            disabled={isInCart(perfume.id)}
                          >
                            <ShoppingBag className="h-4 w-4 mr-2" />
                            {isInCart(perfume.id) ? 'In Cart' : 'Add to Cart'}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {filteredPerfumes.length === 0 && (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl font-semibold mb-2">No fragrances found</h3>
                <p className="text-muted-foreground">Try adjusting your filters to see more results.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
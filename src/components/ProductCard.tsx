import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  isWishlisted?: boolean;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(product.isWishlisted || false);

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const addToCart = () => {
    // Cart functionality would be implemented here
    console.log("Added to cart:", product.name);
  };

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg border border-border">
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-square bg-card">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-2 right-2 h-8 w-8 rounded-full transition-colors ${
              isWishlisted
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/80"
                : "bg-card/80 hover:bg-card text-foreground"
            }`}
            onClick={toggleWishlist}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
          </Button>
        </div>
        
        {/* Product Details */}
        <div className="p-3 space-y-2">
          <h3 className="font-medium text-sm line-clamp-2 text-foreground">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-accent text-accent"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground ml-1">
              {product.rating}
            </span>
          </div>
          
          {/* Price and Cart */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-foreground">
              ${product.price}
            </span>
            <Button
              size="icon"
              className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={addToCart}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
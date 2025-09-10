import { Navigation } from "@/components/Navigation";
import { Header } from "@/components/Header";
import { CategoryScroller } from "@/components/CategoryScroller";
import { PromoBanner } from "@/components/PromoBanner";
import { ProductCard } from "@/components/ProductCard";

// Product images
import headphonesImg from "@/assets/headphones.jpg";
import denimJacketImg from "@/assets/denim-jacket.jpg";
import smartphoneImg from "@/assets/smartphone.jpg";
import smartwatchImg from "@/assets/smartwatch.jpg";

const featuredProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 89.99,
    rating: 4.5,
    image: headphonesImg,
    isWishlisted: false
  },
  {
    id: "2", 
    name: "Stylish Denim Jacket",
    price: 79.99,
    rating: 4.3,
    image: denimJacketImg,
    isWishlisted: true
  },
  {
    id: "3",
    name: "Latest Smartphone Pro",
    price: 999.99,
    rating: 4.8,
    image: smartphoneImg,
    isWishlisted: false
  },
  {
    id: "4",
    name: "Smart Fitness Watch",
    price: 199.99,
    rating: 4.6,
    image: smartwatchImg,
    isWishlisted: false
  }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-4 md:pt-20">
      {/* Navigation */}
      <Navigation cartCount={3} />
      
      {/* Header */}
      <Header />
      
      {/* Category Scroller */}
      <CategoryScroller />
      
      {/* Promo Banner */}
      <PromoBanner />
      
      {/* Featured Products Section */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">Featured Products</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
import { Button } from "@/components/ui/button";
import summerSaleBanner from "@/assets/summer-sale-banner.jpg";

export const PromoBanner = () => {
  return (
    <div className="mx-4 mb-6 relative overflow-hidden rounded-xl">
      <div 
        className="relative h-40 bg-gradient-to-r from-navigation to-primary rounded-xl overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.7), rgba(59, 130, 246, 0.8)), url(${summerSaleBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 flex flex-col justify-center px-6 text-white">
          <h2 className="text-2xl font-bold mb-1">Summer Sale</h2>
          <p className="text-sm opacity-90 mb-4">
            Up to 50% off on selected items
          </p>
          <Button 
            size="sm" 
            className="self-start bg-white text-primary hover:bg-gray-100 font-medium"
          >
            Shop Now
          </Button>
        </div>
      </div>
    </div>
  );
};
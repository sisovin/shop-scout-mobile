import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Home, Grid3X3, ShoppingCart, Bell, User, Menu } from "lucide-react";

interface NavigationProps {
  cartCount?: number;
}

export const Navigation = ({ cartCount = 3 }: NavigationProps) => {
  const navItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Grid3X3, label: "Categories" },
    { icon: ShoppingCart, label: "Cart", badge: cartCount },
    { icon: Bell, label: "Notifications" },
    { icon: User, label: "Profile" },
    { icon: Menu, label: "Menu" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-navigation border-t border-border md:top-0 md:bottom-auto">
      <div className="flex items-center justify-around px-2 py-3 max-w-md mx-auto">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="sm"
            className={`relative flex flex-col items-center gap-1 h-auto py-2 px-3 ${
              item.active 
                ? "text-primary bg-primary/10" 
                : "text-navigation-foreground hover:text-primary hover:bg-primary/5"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
            {item.badge && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs font-bold"
              >
                {item.badge}
              </Badge>
            )}
          </Button>
        ))}
      </div>
    </nav>
  );
};
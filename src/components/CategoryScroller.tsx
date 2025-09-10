import { Button } from "@/components/ui/button";
import { useState } from "react";

const categories = [
  { id: "all", name: "All Categories" },
  { id: "fashion", name: "Fashion" },
  { id: "electronics", name: "Electronics" },
  { id: "beauty", name: "Beauty" },
  { id: "home", name: "Home" }
];

export const CategoryScroller = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="px-4 py-4 bg-background border-b border-border">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? "default" : "secondary"}
            size="sm"
            className={`whitespace-nowrap transition-all duration-200 ${
              activeCategory === category.id
                ? "bg-primary text-primary-foreground shadow-md"
                : "hover:bg-secondary/80"
            }`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </Button>
        ))}
      </div>
    </div>
  );
};
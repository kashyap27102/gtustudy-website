import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string;
    count: number;
  };
  isSelected?: boolean;
  onClick: () => void;
  className?: string;
}

export function CategoryCard({
  category,
  isSelected = false,
  onClick,
  className = "",
}: CategoryCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        isSelected ? "ring-2 ring-primary bg-primary/5" : "hover:shadow-md"
      } ${className}`}
      onClick={onClick}
    >
      <CardContent className="p-6 text-center">
        <div
          className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto transition-transform hover:scale-110`}
        >
          {category.icon}
        </div>
        <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {category.description}
        </p>
        <div className="flex items-center justify-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {category.count} items
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

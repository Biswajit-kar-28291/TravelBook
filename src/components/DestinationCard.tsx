import { Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface DestinationCardProps {
  id: string;
  name: string;
  country: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  duration: string;
}

const DestinationCard = ({
  id,
  name,
  country,
  description,
  price,
  rating,
  reviews,
  image,
  duration,
}: DestinationCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
          ${price}
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="font-semibold">{rating}</span>
          <span className="text-sm text-muted-foreground">({reviews} reviews)</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
        <p className="text-sm font-medium">Duration: {duration}</p>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button 
          onClick={() => navigate("/bookings")} 
          className="w-full"
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DestinationCard;
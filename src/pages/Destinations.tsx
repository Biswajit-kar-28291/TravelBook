import { useState } from "react";
import DestinationCard from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import destinationsData from "@/data/destinations.json";

const Destinations = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Beach", "City", "Adventure"];

  const filteredDestinations = filter === "All" 
    ? destinationsData 
    : destinationsData.filter(dest => dest.category === filter);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Explore Destinations</h1>
          <p className="text-xl text-muted-foreground">
            Find your perfect getaway from our curated collection
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} {...destination} />
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No destinations found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;

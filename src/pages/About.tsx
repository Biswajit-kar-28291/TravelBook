import { Globe, Users, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">About TravelBook</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in creating unforgettable travel experiences since 2020
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-card p-8 rounded-lg shadow-lg border border-border">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              TravelBook was founded with a simple mission: to make world-class travel experiences 
              accessible to everyone. We believe that exploring new destinations, experiencing different 
              cultures, and creating lasting memories shouldn't be complicated or overwhelming.
            </p>
            <p className="text-muted-foreground mb-4">
              Our team of travel enthusiasts has curated the finest destinations and experiences from 
              around the globe. We work directly with local partners to ensure you get authentic 
              experiences at the best possible prices.
            </p>
            <p className="text-muted-foreground">
              Whether you're seeking a relaxing beach getaway, an adventurous mountain trek, or an 
              immersive cultural experience, we're here to turn your travel dreams into reality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">150+</h3>
            <p className="text-muted-foreground">Destinations Worldwide</p>
          </div>

          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">50K+</h3>
            <p className="text-muted-foreground">Happy Travelers</p>
          </div>

          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">25+</h3>
            <p className="text-muted-foreground">Industry Awards</p>
          </div>

          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">4.9/5</h3>
            <p className="text-muted-foreground">Customer Rating</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-8 rounded-lg shadow-lg border border-border">
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Customer First</h3>
                <p className="text-muted-foreground">
                  Your satisfaction and safety are our top priorities. We go above and beyond to 
                  ensure every trip exceeds your expectations.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Authenticity</h3>
                <p className="text-muted-foreground">
                  We partner with local experts to provide genuine, immersive experiences that 
                  connect you with the heart of each destination.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                <p className="text-muted-foreground">
                  We're committed to responsible tourism that benefits local communities and 
                  preserves the beauty of our planet for future generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
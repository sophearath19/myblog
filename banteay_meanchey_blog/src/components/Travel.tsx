import templeImage from "@/assets/travel-temple.jpg";
import villageImage from "@/assets/travel-village.jpg";
import poipetImage from "@/assets/travel-poipet.jpg";
import ricefieldsImage from "@/assets/travel-ricefields.jpg";
import marketImage from "@/assets/travel-market.jpg";
import bridgeImage from "@/assets/travel-bridge.jpg";
import pagodaImage from "@/assets/travel-pagoda.jpg";
import { MapPin, Clock, Star, Users, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

const destinations = [
  {
    title: "Banteay Chhmar Temple",
    description: "Explore one of the largest and most mysterious temples of the Angkorian era, featuring unique carved faces and intricate bas-reliefs depicting historical battles and daily life.",
    image: templeImage,
    location: "Thma Puok District",
    duration: "Full Day",
    rating: "4.9",
    visitors: "50K+",
    featured: true,
  },
  {
    title: "Traditional Villages",
    description: "Experience authentic Cambodian rural life in traditional stilted villages, where centuries-old customs, rice farming traditions, and warm hospitality await every visitor.",
    image: villageImage,
    location: "Sisophon Area",
    duration: "Half Day",
    rating: "4.7",
    visitors: "25K+",
    featured: true,
  },
  {
    title: "Poipet Border Town",
    description: "Discover the bustling gateway between Cambodia and Thailand, featuring vibrant markets, diverse cuisine, and a unique blend of Khmer and Thai cultures.",
    image: poipetImage,
    location: "Poipet City",
    duration: "Half Day",
    rating: "4.3",
    visitors: "100K+",
    featured: false,
  },
  {
    title: "Emerald Rice Terraces",
    description: "Witness the breathtaking beauty of Cambodia's rice paddies, where emerald green fields stretch to the horizon and farmers work using time-honored techniques.",
    image: ricefieldsImage,
    location: "Rural Banteay Meanchey",
    duration: "3-4 Hours",
    rating: "4.8",
    visitors: "15K+",
    featured: false,
  },
  {
    title: "Phsar Leu Market",
    description: "Immerse yourself in the colors and aromas of a traditional Cambodian market, offering fresh tropical fruits, local delicacies, handcrafted goods, and authentic souvenirs.",
    image: marketImage,
    location: "Sisophon Central",
    duration: "2-3 Hours",
    rating: "4.5",
    visitors: "80K+",
    featured: false,
  },
  {
    title: "Ancient Stone Bridge",
    description: "Visit the historic laterite bridges built during the Angkorian period, engineering marvels that have stood for centuries surrounded by lush tropical vegetation.",
    image: bridgeImage,
    location: "Thma Puok",
    duration: "2 Hours",
    rating: "4.6",
    visitors: "10K+",
    featured: false,
  },
  {
    title: "Wat Preah Phnom Pagoda",
    description: "Experience spiritual tranquility at this magnificent golden pagoda, where devotees gather to pray and visitors can learn about Theravada Buddhist traditions.",
    image: pagodaImage,
    location: "Sisophon Town",
    duration: "1-2 Hours",
    rating: "4.7",
    visitors: "35K+",
    featured: false,
  },
];

const Travel = () => {
  const featuredDestinations = destinations.filter(d => d.featured);
  const otherDestinations = destinations.filter(d => !d.featured);

  return (
    <section id="travel" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-body text-primary font-medium tracking-widest uppercase mb-4">
              Travel Destinations
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Places to Explore
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              From ancient temples to serene countryside, discover the hidden gems 
              that make Banteay Meanchey a traveler's paradise. Each destination offers 
              a unique glimpse into Cambodia's rich heritage and natural beauty.
            </p>
          </div>

          {/* Featured Destinations - Large Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {featuredDestinations.map((dest, index) => (
              <div
                key={dest.title}
                className="group bg-background rounded-2xl overflow-hidden shadow-card card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-medium font-body">
                    Featured
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="w-4 h-4 text-secondary fill-current" />
                    <span className="font-body text-sm font-medium text-foreground">{dest.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-3">
                    {dest.title}
                  </h3>
                  <p className="font-body text-muted-foreground mb-4">
                    {dest.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-body">{dest.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="font-body">{dest.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="font-body">{dest.visitors} visitors</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full font-body">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Other Destinations - Smaller Cards Grid */}
          <div className="mb-8">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-6 text-center">
              More Places to Discover
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {otherDestinations.map((dest, index) => (
                <div
                  key={dest.title}
                  className="group bg-background rounded-xl overflow-hidden shadow-card card-hover"
                  style={{ animationDelay: `${(index + 2) * 0.1}s` }}
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
                      <Star className="w-3 h-3 text-secondary fill-current" />
                      <span className="font-body text-xs font-medium text-foreground">{dest.rating}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h4 className="font-display text-base font-semibold text-foreground mb-1 line-clamp-1">
                      {dest.title}
                    </h4>
                    <p className="font-body text-xs text-muted-foreground mb-2 line-clamp-2">
                      {dest.description}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3 text-primary" />
                      <span className="font-body line-clamp-1">{dest.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <div className="bg-background rounded-2xl p-8 md:p-12 shadow-card">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Camera className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Ready to Explore?
              </h3>
              <p className="font-body text-muted-foreground mb-6 max-w-xl mx-auto">
                Plan your perfect trip to Banteay Meanchey with our curated guides and local insights. 
                Discover hidden gems, authentic experiences, and unforgettable adventures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="font-body font-medium px-8">
                  View All Destinations
                </Button>
                <Button size="lg" variant="outline" className="font-body font-medium px-8">
                  Download Travel Guide
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Travel;

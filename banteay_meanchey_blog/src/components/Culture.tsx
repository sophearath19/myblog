import dancerImage from "@/assets/culture-dancer.jpg";
import foodImage from "@/assets/culture-food.jpg";
import silkImage from "@/assets/culture-silk.jpg";
import festivalImage from "@/assets/culture-festival.jpg";
import { Music, Utensils, Palette, Heart, Sparkles, Drum, Shirt, Flower2 } from "lucide-react";

const cultureItems = [
  {
    icon: Music,
    title: "Traditional Dance",
    description: "The graceful Apsara dance, a UNESCO masterpiece, tells stories of gods and ancient legends through intricate hand movements.",
  },
  {
    icon: Utensils,
    title: "Khmer Cuisine",
    description: "Savor authentic dishes like Fish Amok, Lok Lak, Nom Banh Chok, and refreshing tropical fruits unique to the region.",
  },
  {
    icon: Palette,
    title: "Art & Crafts",
    description: "Discover silk weaving, silver smithing, stone carving, and lacquerware traditions passed down through generations.",
  },
  {
    icon: Heart,
    title: "Warm Hospitality",
    description: "Experience the genuine warmth and kindness of Cambodian people, whose welcoming spirit defines Khmer culture.",
  },
];

const traditions = [
  {
    icon: Drum,
    title: "Traditional Music",
    description: "Pin Peat orchestras and Chapei Dong Veng storytelling represent Cambodia's rich musical heritage.",
  },
  {
    icon: Shirt,
    title: "Traditional Dress",
    description: "The elegant Sampot and Sbai remain symbols of Khmer identity worn during ceremonies and celebrations.",
  },
  {
    icon: Flower2,
    title: "Buddhist Traditions",
    description: "Theravada Buddhism shapes daily life, from morning alms-giving to temple festivals throughout the year.",
  },
  {
    icon: Sparkles,
    title: "Festivals",
    description: "Khmer New Year, Pchum Ben, and Water Festival bring communities together in joyful celebration.",
  },
];

const Culture = () => {
  return (
    <section id="culture" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-body text-primary font-medium tracking-widest uppercase mb-4">
              Rich Heritage
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Cambodian Culture
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Immerse yourself in a vibrant culture that has flourished for over a millennium, 
              from ancient temple rituals to contemporary celebrations. Cambodia's cultural 
              heritage is a living treasure that continues to inspire and captivate visitors.
            </p>
          </div>

          {/* Main Culture Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Image Gallery - 4 images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
                <img
                  src={dancerImage}
                  alt="Apsara dancer in traditional costume"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card mt-8">
                <img
                  src={foodImage}
                  alt="Traditional Cambodian cuisine"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card -mt-8">
                <img
                  src={silkImage}
                  alt="Traditional Khmer silk weaving"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
                <img
                  src={festivalImage}
                  alt="Cambodian water festival celebration"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Culture Features */}
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
                Experience Khmer Heritage
              </h3>
              {cultureItems.map((item, index) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-xl bg-card shadow-card card-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Living Traditions Section */}
          <div className="bg-card rounded-2xl p-8 md:p-12 mb-16">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
              Living Traditions
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {traditions.map((item, index) => (
                <div
                  key={item.title}
                  className="text-center p-4 bg-background rounded-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="bg-primary/5 rounded-2xl p-8 md:p-12 text-center">
            <blockquote className="font-display text-xl md:text-2xl text-foreground italic mb-4">
              "Cambodia is a country of smiles, ancient wonders, and a resilient spirit 
              that continues to inspire travelers from around the world. To know Cambodia 
              is to love its people and their timeless traditions."
            </blockquote>
            <p className="font-body text-muted-foreground">— Ancient Khmer Wisdom</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Culture;

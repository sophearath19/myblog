import landscapeImage from "@/assets/about-landscape.jpg";
import { MapPin, Users, Calendar, Award, Mountain, Compass, TreePine, Sun } from "lucide-react";

const stats = [
  { icon: MapPin, label: "Area", value: "6,679 km²", description: "Northwestern Cambodia" },
  { icon: Users, label: "Population", value: "859,545", description: "Friendly locals" },
  { icon: Calendar, label: "Best Time", value: "Nov - Apr", description: "Dry season" },
  { icon: Award, label: "Heritage Sites", value: "12+", description: "Ancient temples" },
];

const highlights = [
  {
    icon: Mountain,
    title: "Natural Beauty",
    description: "Rolling hills, fertile plains, and pristine countryside landscapes untouched by mass tourism.",
  },
  {
    icon: Compass,
    title: "Strategic Location",
    description: "Gateway between Thailand and Cambodia, offering unique cross-cultural experiences.",
  },
  {
    icon: TreePine,
    title: "Agricultural Heritage",
    description: "Traditional rice farming, sugar palm cultivation, and sustainable farming practices.",
  },
  {
    icon: Sun,
    title: "Tropical Climate",
    description: "Warm tropical weather year-round with distinct wet and dry seasons.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-body text-primary font-medium tracking-widest uppercase mb-4">
              About the Province
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Gateway to Ancient Wonders
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Banteay Meanchey, meaning "Citadel of Victory," is a province in northwestern Cambodia 
              that serves as the gateway between Thailand and the ancient Khmer Empire. Rich in history, 
              culture, and natural beauty, it offers travelers an authentic Cambodian experience.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-lg p-6 text-center shadow-card card-hover"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-display text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="font-body text-sm font-medium text-foreground">{stat.label}</p>
                <p className="font-body text-xs text-muted-foreground mt-1">{stat.description}</p>
              </div>
            ))}
          </div>

          {/* Main Content with Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-6">
                A Land of Rich History
              </h3>
              <div className="space-y-4 font-body text-muted-foreground">
                <p>
                  Located in the heart of the ancient Khmer Empire, Banteay Meanchey is home to 
                  some of Cambodia's most remarkable yet lesser-known archaeological treasures. 
                  The province played a significant role in the empire's military and cultural history.
                </p>
                <p>
                  The province is famous for the magnificent Banteay Chhmar temple complex, 
                  a sprawling 12th-century masterpiece that rivals Angkor Wat in artistic 
                  grandeur and historical significance. Built by King Jayavarman VII, this temple 
                  features unique multi-faced towers and extensive bas-reliefs.
                </p>
                <p>
                  With its capital city of Sisophon serving as a major crossroads, the province 
                  offers visitors an authentic glimpse into Cambodian rural life, ancient 
                  heritage, and warm hospitality that defines the Khmer spirit.
                </p>
                <p>
                  Beyond the temples, discover traditional villages, vibrant markets, sacred pagodas, 
                  and landscapes that have remained largely unchanged for centuries. The province 
                  offers a unique opportunity to experience Cambodia away from the tourist crowds.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
                <img
                  src={landscapeImage}
                  alt="Beautiful Cambodian countryside sunset"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-elegant">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-display text-xl font-bold text-primary">12th</span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Century Heritage</p>
                    <p className="font-body text-xs text-muted-foreground">Angkorian Period</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="bg-card rounded-2xl p-8 md:p-12">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
              Why Visit Banteay Meanchey?
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="text-center p-4"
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
        </div>
      </div>
    </section>
  );
};

export default About;

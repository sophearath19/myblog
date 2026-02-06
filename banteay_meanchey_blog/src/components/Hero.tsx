import heroImage from "@/assets/hero-cambodia.jpg";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Ancient temple in Banteay Meanchey, Cambodia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <p className="font-body text-secondary font-medium tracking-widest uppercase mb-4">
            Discover the Heart of Cambodia
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Banteay Meanchey
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Journey through ancient temples, vibrant culture, and breathtaking landscapes 
            in Cambodia's northwestern frontier province
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium px-8"
            >
              Explore Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 font-body font-medium px-8"
            >
              Watch Video
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
            <ChevronDown size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: "Sisophon, Banteay Meanchey, Cambodia",
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+855 54 958 888",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@banteaymeanchey.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: "Mon - Fri: 8:00 AM - 5:00 PM",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-body text-primary font-medium tracking-widest uppercase mb-4">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Contact Us
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Have questions about visiting Banteay Meanchey? We're here to help you 
              plan your perfect Cambodian adventure.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                Send us a Message
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-2 block">
                      Name
                    </label>
                    <Input placeholder="Your name" className="font-body" />
                  </div>
                  <div>
                    <label className="font-body text-sm font-medium text-foreground mb-2 block">
                      Email
                    </label>
                    <Input type="email" placeholder="your@email.com" className="font-body" />
                  </div>
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">
                    Subject
                  </label>
                  <Input placeholder="How can we help?" className="font-body" />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your travel plans..." 
                    rows={5}
                    className="font-body resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full font-body font-medium">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="grid gap-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="flex gap-4 p-4 rounded-xl bg-card shadow-card"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-foreground mb-1">
                        {info.title}
                      </h4>
                      <p className="font-body text-sm text-muted-foreground">
                        {info.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="aspect-video rounded-2xl bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <p className="font-display text-lg font-semibold text-foreground mb-2">
                    Banteay Meanchey Province
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    Northwestern Cambodia, bordering Thailand
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

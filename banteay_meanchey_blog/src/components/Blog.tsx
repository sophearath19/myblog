import { Calendar, ArrowRight, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import templeImage from "@/assets/travel-temple.jpg";
import foodImage from "@/assets/culture-food.jpg";
import festivalImage from "@/assets/culture-festival.jpg";
import marketImage from "@/assets/travel-market.jpg";
import ricefieldsImage from "@/assets/travel-ricefields.jpg";
import pagodaImage from "@/assets/travel-pagoda.jpg";

const featuredPost = {
  title: "Exploring Banteay Chhmar: A Hidden Angkorian Gem",
  excerpt: "Discover why this 12th-century temple complex deserves a spot on every traveler's itinerary. From its mysterious multi-faced towers to intricate bas-reliefs, Banteay Chhmar offers an authentic glimpse into the grandeur of the Khmer Empire without the crowds of Angkor Wat.",
  date: "January 15, 2026",
  category: "Travel Guide",
  author: "Sarah Chen",
  readTime: "8 min read",
  image: templeImage,
};

const blogPosts = [
  {
    title: "Traditional Khmer Cuisine: A Culinary Journey",
    excerpt: "From street food to royal recipes, explore the rich flavors of Cambodian cooking that have been perfected over centuries.",
    date: "January 10, 2026",
    category: "Food & Culture",
    author: "David Kim",
    readTime: "6 min read",
    image: foodImage,
  },
  {
    title: "Festival Season in Cambodia: What to Expect",
    excerpt: "Plan your visit around Cambodia's most vibrant celebrations and traditional festivals for an unforgettable experience.",
    date: "January 5, 2026",
    category: "Events",
    author: "Lisa Nguyen",
    readTime: "5 min read",
    image: festivalImage,
  },
  {
    title: "Local Markets: Your Guide to Authentic Shopping",
    excerpt: "Navigate Cambodia's bustling markets like a local and find unique souvenirs, fresh produce, and handcrafted treasures.",
    date: "December 28, 2025",
    category: "Shopping",
    author: "Mark Thompson",
    readTime: "4 min read",
    image: marketImage,
  },
  {
    title: "Rice Farming: The Heart of Rural Cambodia",
    excerpt: "Learn about traditional rice cultivation methods and how this ancient practice shapes Cambodian life and landscape.",
    date: "December 20, 2025",
    category: "Culture",
    author: "Sophea Meas",
    readTime: "7 min read",
    image: ricefieldsImage,
  },
  {
    title: "Buddhist Temples: A Spiritual Journey",
    excerpt: "Discover the significance of pagodas in Cambodian society and learn proper etiquette for temple visits.",
    date: "December 15, 2025",
    category: "Religion",
    author: "James Wong",
    readTime: "5 min read",
    image: pagodaImage,
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="font-body text-primary font-medium tracking-widest uppercase mb-4">
                Latest Stories
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                From Our Blog
              </h2>
              <p className="font-body text-muted-foreground mt-4 max-w-xl">
                Insights, guides, and stories from Cambodia to help you plan your perfect adventure.
              </p>
            </div>
            <Button variant="outline" className="w-fit font-body">
              View All Posts
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Featured Post */}
          <div className="bg-background rounded-2xl overflow-hidden shadow-card card-hover mb-12">
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-medium font-body bg-primary text-primary-foreground rounded-full">
                    Featured
                  </span>
                  <span className="inline-block px-3 py-1 text-xs font-medium font-body bg-primary/10 text-primary rounded-full">
                    {featuredPost.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  {featuredPost.title}
                </h3>
                <p className="font-body text-muted-foreground mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span className="font-body">{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span className="font-body">{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-body">{featuredPost.readTime}</span>
                  </div>
                </div>
                <Button className="w-fit font-body">
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={post.title}
                className="group bg-background rounded-2xl overflow-hidden shadow-card card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <span className="inline-block px-3 py-1 text-xs font-medium font-body bg-primary/10 text-primary rounded-full mb-4">
                    {post.category}
                  </span>
                  
                  <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span className="font-body">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span className="font-body">{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span className="font-body">{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-16 bg-primary/5 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              Stay Updated
            </h3>
            <p className="font-body text-muted-foreground mb-6 max-w-xl mx-auto">
              Subscribe to our newsletter for the latest travel tips, cultural insights, 
              and exclusive content from Cambodia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-input bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="font-body px-6">Subscribe</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;

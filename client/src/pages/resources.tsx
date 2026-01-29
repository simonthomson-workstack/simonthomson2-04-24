import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Video, 
  BookOpen, 
  Download, 
  ArrowRight, 
  Search,
  Clock,
  Calendar,
  Play
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";

const resourceCategories = [
  { id: "all", label: "All Resources" },
  { id: "blog", label: "Blog" },
  { id: "whitepapers", label: "Whitepapers" },
  { id: "webinars", label: "Webinars" },
  { id: "case-studies", label: "Case Studies" },
];

const resources = [
  {
    id: 1,
    type: "whitepaper",
    category: "whitepapers",
    title: "The Science of Sustainable High Performance",
    description: "A data-backed dive into how organisations can achieve sustainable high performance without burning out their people.",
    readTime: "15 min read",
    date: "January 2026",
    featured: true,
    icon: FileText,
  },
  {
    id: 2,
    type: "blog",
    category: "blog",
    title: "Understanding Psychosocial Risk Under WHS 2024",
    description: "What the new workplace health and safety regulations mean for your organisation and how to prepare.",
    readTime: "8 min read",
    date: "January 2026",
    featured: false,
    icon: BookOpen,
  },
  {
    id: 3,
    type: "webinar",
    category: "webinars",
    title: "From Reactive to Predictive: The Future of HR",
    description: "Learn how AI is transforming HR from a reactive support function to a predictive strategic partner.",
    readTime: "45 min watch",
    date: "February 2026",
    featured: true,
    icon: Video,
  },
  {
    id: 4,
    type: "case-study",
    category: "case-studies",
    title: "How Future Advisory Achieved 19x ROI",
    description: "A deep dive into how one organisation transformed their workforce intelligence with Everperform.",
    readTime: "10 min read",
    date: "December 2025",
    featured: true,
    icon: FileText,
  },
  {
    id: 5,
    type: "blog",
    category: "blog",
    title: "The EP Score: A New Metric for Human Performance",
    description: "Introducing a unified metric that links performance, wellbeing, and compliance across your organisation.",
    readTime: "6 min read",
    date: "January 2026",
    featured: false,
    icon: BookOpen,
  },
  {
    id: 6,
    type: "whitepaper",
    category: "whitepapers",
    title: "Building Trust Through Transparency",
    description: "How data-driven transparency builds organisational trust and improves performance outcomes.",
    readTime: "20 min read",
    date: "November 2025",
    featured: false,
    icon: FileText,
  },
  {
    id: 7,
    type: "webinar",
    category: "webinars",
    title: "Board Governance and Psychosocial Risk",
    description: "A guide for directors on meeting their obligations under new WHS regulations.",
    readTime: "60 min watch",
    date: "January 2026",
    featured: false,
    icon: Video,
  },
  {
    id: 8,
    type: "case-study",
    category: "case-studies",
    title: "Reducing Turnover at TechCorp Australia",
    description: "How predictive analytics helped identify and address turnover risks before they impacted the business.",
    readTime: "8 min read",
    date: "October 2025",
    featured: false,
    icon: FileText,
  },
];

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  usePageMeta({
    title: "Resources | Everperform",
    description: "Explore Everperform's library of research, guides, and best practices for performance, wellbeing, and compliance intelligence.",
    canonical: "https://everperform.com/resources",
    ogTitle: "Resources | Everperform",
    ogDescription: "Insights and best practices for workforce intelligence. Blog, whitepapers, webinars, and case studies.",
  });

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = activeCategory === "all" || resource.category === activeCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredResources = resources.filter((r) => r.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">Resources</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Insights for workforce intelligence
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Explore our library of research, guides, and best practices for performance, 
                wellbeing, and compliance intelligence.
              </p>
              
              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search resources..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-resources"
                />
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Featured Resources */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold mb-8">Featured Resources</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="h-full flex flex-col hover-elevate overflow-hidden" data-testid={`featured-resource-${resource.id}`}>
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <resource.icon className="h-12 w-12 text-primary/50" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <Badge variant="secondary" className="w-fit mb-3 text-xs">
                        {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                      </Badge>
                      <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground flex-grow mb-4">
                        {resource.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {resource.readTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {resource.date}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* All Resources */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {resourceCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  data-testid={`filter-${category.id}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
            
            {/* Resources Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-6 h-full flex flex-col hover-elevate" data-testid={`resource-${resource.id}`}>
                    <div className="flex items-start gap-3 mb-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {resource.type === "webinar" ? (
                          <Play className="h-5 w-5 text-primary" />
                        ) : resource.type === "whitepaper" ? (
                          <Download className="h-5 w-5 text-primary" />
                        ) : (
                          <BookOpen className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold mb-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground flex-grow mb-4">
                      {resource.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {resource.readTime}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 text-primary">
                        {resource.type === "webinar" ? "Watch" : "Read"}
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            {filteredResources.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No resources found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>
        
        {/* Newsletter CTA */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Get insights delivered to your inbox
                </h2>
                <p className="text-muted-foreground mb-6">
                  Subscribe to our newsletter for the latest research, best practices, 
                  and product updates.
                </p>
                <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1"
                    data-testid="input-newsletter-email-resources"
                  />
                  <Button type="submit" className="gap-2" data-testid="button-subscribe-resources">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

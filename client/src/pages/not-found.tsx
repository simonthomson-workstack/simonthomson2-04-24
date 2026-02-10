import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  const popularPages = [
    { title: "Solutions", href: "/solutions" },
    { title: "Pricing", href: "/pricing" },
    { title: "AI Studio", href: "/ai-studio" },
    { title: "Resources", href: "/resources" },
    { title: "About", href: "/about" },
    { title: "Request Demo", href: "/demo" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center px-4 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md"
        >
          <div className="text-8xl font-bold gradient-text mb-4">404</div>
          <h1 className="text-2xl font-bold mb-4">Page not found</h1>
          <p className="text-muted-foreground mb-8">
            Sorry, we couldn't find the page you're looking for. 
            It might have been moved or doesn't exist.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="w-full sm:w-auto gap-2" data-testid="button-go-home">
                <Home className="h-4 w-4" />
                Go to Home
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="w-full sm:w-auto gap-2" 
              onClick={() => window.history.back()}
              data-testid="button-go-back"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          </div>

          <div className="mt-8">
            <p className="text-sm text-muted-foreground mb-4">Or try one of these pages:</p>
            <div className="flex flex-wrap gap-4 justify-center">
              {popularPages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="text-foreground hover:underline"
                  data-testid={`link-404-${page.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {page.title}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

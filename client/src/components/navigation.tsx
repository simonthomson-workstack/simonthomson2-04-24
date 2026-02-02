import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Activity, Shield, Heart, Brain, Users, Target, Building2, Bot, BarChart3, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const platformItems = [
  {
    title: "Performance Intelligence",
    href: "/#platform",
    description: "Measure and optimize team performance with AI-driven insights",
    icon: Activity,
  },
  {
    title: "Wellbeing Analytics",
    href: "/#platform",
    description: "Monitor and support employee wellbeing in real-time",
    icon: Heart,
  },
  {
    title: "Compliance Assurance",
    href: "/#platform",
    description: "Automated psychosocial risk management and WHS compliance",
    icon: Shield,
  },
  {
    title: "AI Intelligence Engine",
    href: "/#platform",
    description: "The Everperform AI Engine powers predictive analytics",
    icon: Brain,
  },
];

const solutionsItems = [
  {
    title: "For HR Leaders",
    href: "/solutions#hr",
    description: "Strategic workforce intelligence for people decisions",
    icon: Users,
  },
  {
    title: "For Board Directors",
    href: "/solutions#board",
    description: "Governance dashboards and compliance visibility",
    icon: Building2,
  },
  {
    title: "For People Managers",
    href: "/solutions#managers",
    description: "Daily guidance to support and develop teams",
    icon: Target,
  },
];

export function Navigation() {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      if (location !== "/") {
        setLocation("/");
        setTimeout(() => {
          const element = document.querySelector(href.replace("/", ""));
          element?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        const element = document.querySelector(href.replace("/", ""));
        element?.scrollIntoView({ behavior: "smooth" });
      }
    } else if (href.includes("#")) {
      const [path, hash] = href.split("#");
      setLocation(path);
      setTimeout(() => {
        const element = document.getElementById(hash);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setLocation(href);
    }
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="container flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3" data-testid="link-logo">
          <div className="flex items-center gap-3">
            {/* Circular ring logo - exact copy */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <circle cx="16" cy="16" r="13" stroke="url(#logoGradient)" strokeWidth="5" fill="none" />
            </svg>
            <span className="text-base font-normal tracking-[0.25em] text-violet-600 dark:text-violet-400 uppercase">Everperform</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent" data-testid="nav-trigger-platform">Platform</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                  {platformItems.map((item) => (
                    <li key={item.title}>
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                        data-testid={`link-platform-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          <div className="text-sm font-medium leading-none">{item.title}</div>
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent" data-testid="nav-trigger-solutions">Solutions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4">
                  {solutionsItems.map((item) => (
                    <li key={item.title}>
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                        data-testid={`link-solution-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          <div className="text-sm font-medium leading-none">{item.title}</div>
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/industries"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/industries" && "bg-accent/10"
                )}
                data-testid="nav-link-industries"
              >
                Industries
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/pricing"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/pricing" && "bg-accent/10"
                )}
                data-testid="nav-link-pricing"
              >
                Pricing
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/resources"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/resources" && "bg-accent/10"
                )}
                data-testid="nav-link-resources"
              >
                Resources
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/industry-benchmarks"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/industry-benchmarks" && "bg-accent/10"
                )}
                data-testid="nav-link-benchmarks"
              >
                <BarChart3 className="h-4 w-4 mr-1" />
                Benchmarks
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/partners"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/partners" && "bg-accent/10"
                )}
                data-testid="nav-link-partners"
              >
                Partners
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/ai-studio"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/ai-studio" && "bg-accent/10"
                )}
                data-testid="nav-link-ai-studio"
              >
                <Bot className="h-4 w-4 mr-1" />
                AI Studio
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/development"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/development" && "bg-accent/10"
                )}
                data-testid="nav-link-development"
              >
                <GraduationCap className="h-4 w-4 mr-1" />
                Development
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/about"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/about" && "bg-accent/10"
                )}
                data-testid="nav-link-about"
              >
                About
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/demo" className="hidden sm:block">
            <Button data-testid="button-get-demo">Get a Demo</Button>
          </Link>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">Platform</h4>
                  {platformItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 py-2 text-sm w-full text-left"
                      data-testid={`link-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.title}
                    </button>
                  ))}
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">Solutions</h4>
                  {solutionsItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 py-2 text-sm w-full text-left"
                      data-testid={`link-mobile-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.title}
                    </button>
                  ))}
                </div>
                <Link
                  href="/industries"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-industries"
                >
                  Industries
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-pricing"
                >
                  Pricing
                </Link>
                <Link
                  href="/resources"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-resources"
                >
                  Resources
                </Link>
                <Link
                  href="/industry-benchmarks"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-benchmarks"
                >
                  <BarChart3 className="h-4 w-4" />
                  Benchmarks
                </Link>
                <Link
                  href="/partners"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-partners"
                >
                  Partners
                </Link>
                <Link
                  href="/ai-studio"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-ai-studio"
                >
                  <Bot className="h-4 w-4" />
                  AI Studio
                </Link>
                <Link
                  href="/development"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-development"
                >
                  <GraduationCap className="h-4 w-4" />
                  Development
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-about"
                >
                  About
                </Link>
                <Link href="/demo" onClick={() => setMobileOpen(false)} className="mt-4">
                  <Button className="w-full" data-testid="button-mobile-demo">
                    Get a Demo
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

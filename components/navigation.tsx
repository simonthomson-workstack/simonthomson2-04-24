"use client";

import posthog from 'posthog-js';
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
const logoIcon = "/assets/image_1770743595788.png";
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
import {
  Menu,
  Activity,
  Shield,
  Heart,
  Brain,
  Users,
  Target,
  Building2,
  BarChart3,
  BookOpen,
  Factory,
  Compass,
  Route,
  Monitor,
  Scale,
  HardHat,
  Calculator,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Combined Platform dropdown: Platform features + Solutions + Industries
const platformItems = [
  {
    title: "Compliance Assurance",
    href: "/#platform",
    description: "Automated psychosocial risk management and WHS compliance",
    icon: Shield,
  },
  {
    title: "Wellbeing Analytics",
    href: "/#platform",
    description: "Monitor and support employee wellbeing in real-time",
    icon: Heart,
  },
  {
    title: "Performance Intelligence",
    href: "/performance-intelligence",
    description:
      "Where feeling meets fact — subjective sentiment meets objective performance data",
    icon: Activity,
  },
  {
    title: "AI Intelligence Engine",
    href: "/#platform",
    description: "The Everperform AI Engine powers predictive analytics",
    icon: Brain,
  },
  {
    title: "For HR Professionals",
    href: "/solutions/hr",
    description: "Employee experience, people priorities & wellbeing",
    icon: Users,
  },
  {
    title: "For Executives & Directors",
    href: "/solutions/executives",
    description: "Performance, capability, capacity & strategic success",
    icon: Building2,
  },
  {
    title: "For Managers",
    href: "/solutions/managers",
    description: "Build best teams, ensure safety, achieve targets",
    icon: Target,
  },
  {
    title: "Industries",
    href: "/industry",
    description:
      "Tailored solutions for Legal, Engineering, Healthcare & more",
    icon: Factory,
  },
  {
    title: "Implementation Journey",
    href: "/implementation-journey",
    description: "Change management roadmap for deploying Everperform",
    icon: Route,
  },
];

const industriesItems = [
  {
    title: "All Industries",
    href: "/industry",
    description: "Overview of how Everperform serves every sector",
    icon: Factory,
  },
  {
    title: "Legal",
    href: "/industry/legal",
    description: "Psychosocial compliance and burnout prevention for law firms",
    icon: Scale,
  },
  {
    title: "Engineering",
    href: "/industry/engineering",
    description: "Data-driven workforce intelligence for engineering teams",
    icon: Compass,
  },
  {
    title: "Health & Aged Care",
    href: "/industry/health",
    description: "Early-warning wellbeing signals for the care sector",
    icon: Heart,
  },
  {
    title: "Construction",
    href: "/industry/construction",
    description: "Extend safety frameworks to cover psychosocial risk",
    icon: HardHat,
  },
  {
    title: "Accounting",
    href: "/industry/accounting",
    description: "Tackle peak-season burnout and graduate retention",
    icon: Calculator,
  },
];

// Combined Resources dropdown: Resources + Benchmarks + Partners + Learning
const resourcesItems = [
  {
    title: "Resources",
    href: "/resources",
    description: "Articles, guides, and research on performance and wellbeing",
    icon: BookOpen,
  },
  {
    title: "Psychosocial Safety",
    href: "/resources/psychosocial-safety",
    description: "Comprehensive psychosocial hazard guidance and regulatory resources",
    icon: Shield,
    isNew: true,
  },
  {
    title: "Industry Benchmarks",
    href: "/industry-benchmarks",
    description: "Australian workforce statistics and analytics",
    icon: BarChart3,
  },
];

export function Navigation() {
  const location = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    posthog.capture('navigation_clicked', { destination: href });
    if (href.startsWith("/#")) {
      if (location !== "/") {
        router.push("/");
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
      router.push(path);
      setTimeout(() => {
        const element = document.getElementById(hash);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      router.push(href);
    }
  };

  return (
    <header className="fixed top-0 z-50 w-full glass-nav">
      <div className="container flex h-16 items-center justify-between gap-6 px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 mr-2"
          data-testid="link-logo"
        >
          <div className="flex items-center gap-2">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">
              Everperform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className="bg-transparent"
                data-testid="nav-trigger-platform"
              >
                Platform
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[550px] gap-3 p-4 md:grid-cols-2">
                  {platformItems.map((item) => (
                    <li key={item.title}>
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                        data-testid={`link-platform-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          <div className="text-sm font-medium leading-none">
                            {item.title}
                          </div>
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
              <NavigationMenuTrigger
                className="bg-transparent"
                data-testid="nav-trigger-resources"
              >
                Resources
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[450px] gap-3 p-4 md:grid-cols-2">
                  {resourcesItems.map((item) => (
                    <li key={item.title} className={"isNew" in item && item.isNew ? "relative overflow-visible" : ""}>
                      {"isNew" in item && item.isNew && (
                        <span className="absolute -top-2.5 right-3 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500 text-white leading-none shadow-sm">
                          NEW
                        </span>
                      )}
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                        data-testid={`link-resources-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="h-5 w-5 text-primary shrink-0" />
                          <div className="text-sm font-medium leading-none whitespace-nowrap">
                            {item.title}
                          </div>
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1 pl-7">
                          {item.description}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className="bg-transparent"
                data-testid="nav-trigger-industries"
              >
                Industries
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[450px] gap-3 p-4 md:grid-cols-2">
                  {industriesItems.map((item) => (
                    <li key={item.title}>
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                        data-testid={`link-industries-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 text-primary" />
                          <div className="text-sm font-medium leading-none">
                            {item.title}
                          </div>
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
                href="/product"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-default hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/product" && "bg-primary/10 text-primary",
                )}
                data-testid="nav-link-product"
              >
                <Monitor className="h-4 w-4 mr-1" />
                Product
              </Link>
            </NavigationMenuItem>


            <NavigationMenuItem>
              <Link
                href="/discover"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-default hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/discover" && "bg-primary/10 text-primary",
                )}
                data-testid="nav-link-discover"
              >
                <Compass className="h-4 w-4 mr-1" />
                Discover
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/roi"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-default hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/roi" && "bg-primary/10 text-primary",
                )}
                data-testid="nav-link-roi"
              >
                <TrendingUp className="h-4 w-4 mr-1" />
                ROI
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/pricing"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-default hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/pricing" && "bg-primary/10 text-primary",
                )}
                data-testid="nav-link-pricing"
              >
                <DollarSign className="h-4 w-4 mr-1" />
                Pricing
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/about"
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-default hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  location === "/about" && "bg-primary/10 text-primary",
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
          <Button asChild className="hidden sm:block" data-testid="button-get-demo">
            <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'get_demo', location: 'navigation' })}>
              Get a Demo
            </Link>
          </Button>
          <Button asChild variant="outline" className="hidden sm:block" data-testid="button-login">
            <a href="https://go.everperform.com" target="_blank" rel="noopener noreferrer" onClick={() => posthog.capture('cta_clicked', { cta_name: 'login', location: 'navigation' })}>
              Login
            </a>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-mobile-menu"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-[400px] overflow-y-auto">
              <nav className="flex flex-col gap-4 mt-8 pb-8" aria-label="Mobile navigation">
                <Button asChild variant="outline" className="w-full" data-testid="button-mobile-login">
                  <a
                    href="https://go.everperform.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => { posthog.capture('cta_clicked', { cta_name: 'login', location: 'mobile_navigation' }); setMobileOpen(false); }}
                  >
                    Login
                  </a>
                </Button>
                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Platform
                  </h4>
                  {platformItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 py-2 text-sm w-full text-left"
                      data-testid={`link-mobile-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.title}
                    </button>
                  ))}
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Resources
                  </h4>
                  {resourcesItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 py-2 text-sm w-full text-left"
                      data-testid={`link-mobile-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <item.icon className="h-5 w-5 text-primary shrink-0" />
                      {item.title}
                      {"isNew" in item && item.isNew && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500 text-white leading-none shadow-sm">
                          NEW
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">
                    Industries
                  </h4>
                  {industriesItems.map((item) => (
                    <button
                      key={item.title}
                      onClick={() => {
                        handleNavClick(item.href);
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 py-2 text-sm w-full text-left"
                      data-testid={`link-mobile-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.title}
                    </button>
                  ))}
                </div>
                <Link
                  href="/product"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-product"
                >
                  <Monitor className="h-4 w-4" />
                  Product
                </Link>
                <Link
                  href="/discover"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-discover"
                >
                  <Compass className="h-4 w-4" />
                  Discover
                </Link>
                <Link
                  href="/roi"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-roi"
                >
                  <TrendingUp className="h-4 w-4" />
                  ROI
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium flex items-center gap-2"
                  data-testid="link-mobile-pricing"
                >
                  <DollarSign className="h-4 w-4" />
                  Pricing
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium"
                  data-testid="link-mobile-about"
                >
                  About
                </Link>
                <Button asChild className="w-full mt-4" data-testid="button-mobile-demo">
                  <Link
                    href="/demo"
                    onClick={() => { posthog.capture('cta_clicked', { cta_name: 'get_demo', location: 'mobile_navigation' }); setMobileOpen(false); }}
                  >
                    Get a Demo
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

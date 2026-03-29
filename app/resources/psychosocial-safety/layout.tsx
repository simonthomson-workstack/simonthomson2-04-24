"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Shield,
  BookOpen,
  Globe,
  Building2,
  Scale,
  Users,
  Lightbulb,
  ExternalLink,
  ChevronRight,
  Home,
  Menu,
  X,
  ClipboardCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const sidebarLinks: Array<{ title: string; href: string; icon: any; description: string; isNew?: boolean }> = [
  {
    title: "Hub",
    href: "/resources/psychosocial-safety",
    icon: Home,
    description: "Psychosocial Safety Centre",
  },
  {
    title: "Comprehensive Overview",
    href: "/resources/psychosocial-safety/overview",
    icon: BookOpen,
    description: "Definition, importance & regulatory context",
  },
  {
    title: "Australian Regulators",
    href: "/resources/psychosocial-safety/australian-regulators",
    icon: Building2,
    description: "WorkSafe, Comcare, Safe Work Australia & more",
  },
  {
    title: "Global Landscape",
    href: "/resources/psychosocial-safety/global-landscape",
    icon: Globe,
    description: "UK, Canada, Europe & emerging markets",
  },
  {
    title: "Physical vs Psychological Injuries",
    href: "/resources/psychosocial-safety/physical-vs-psychological",
    icon: Scale,
    description: "Comparing workplace injury types",
  },
  {
    title: "Assessment Tools",
    href: "/resources/psychosocial-safety/assessment",
    icon: ClipboardCheck,
    description: "Global assessment instruments compared",
    isNew: true,
  },
  {
    title: "Resources & Updates",
    href: "/resources/psychosocial-safety/resources-updates",
    icon: ExternalLink,
    description: "Key links, case studies & emerging content",
  },
  {
    title: "Stakeholder Guides",
    href: "/resources/psychosocial-safety/stakeholders",
    icon: Users,
    description: "Guides for employees, managers, HR & boards",
  },
  {
    title: "Everperform Solution",
    href: "/resources/psychosocial-safety/everperform-solution",
    icon: Lightbulb,
    description: "Early detection & proactive risk mitigation",
  },
];

export default function PsychosocialSafetyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <div className="flex-1 pt-16">
        <div className="border-b bg-card/50">
          <div className="container px-4 md:px-6 py-3">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="breadcrumb-psychosocial">
              <Link href="/resources" className="hover:text-foreground transition-colors">
                Resources
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground font-medium">Psychosocial Safety</span>
            </nav>
          </div>
        </div>

        <div className="container px-4 md:px-6 py-6 lg:py-8">
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border bg-card text-sm font-medium w-full justify-between"
              data-testid="button-mobile-psh-nav"
            >
              <span className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                Navigate Section
              </span>
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            {mobileNavOpen && (
              <div className="mt-2 rounded-lg border bg-card p-2 space-y-1">
                {sidebarLinks.map((link) => {
                  const isActive =
                    link.href === "/resources/psychosocial-safety"
                      ? pathname === link.href
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <link.icon className="h-4 w-4 shrink-0" />
                      {link.title}
                      {link.isNew && (
                        <span className="ml-auto text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500 text-white leading-none shadow-sm">
                          NEW
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-1">
                <div className="flex items-center gap-2 px-3 py-2 mb-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-sm">Psychosocial Safety</span>
                </div>
                {sidebarLinks.map((link) => {
                  const isActive =
                    link.href === "/resources/psychosocial-safety"
                      ? pathname === link.href
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      data-testid={`sidebar-link-${link.href.split("/").pop()}`}
                      className={cn(
                        "group relative flex flex-col rounded-lg px-3 py-2.5 text-sm transition-all overflow-visible",
                        isActive
                          ? "bg-primary/10 border border-primary/20"
                          : "hover:bg-muted",
                        link.isNew && "mt-2"
                      )}
                    >
                      {link.isNew && (
                        <span className="absolute -top-2.5 left-3 inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500 text-white leading-none shadow-sm">
                          NEW
                        </span>
                      )}
                      <span className="flex items-center gap-2.5">
                        <link.icon
                          className={cn(
                            "h-4 w-4 shrink-0 transition-colors",
                            isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                          )}
                        />
                        <span
                          className={cn(
                            "font-medium transition-colors whitespace-nowrap",
                            isActive ? "text-primary" : "text-foreground"
                          )}
                        >
                          {link.title}
                        </span>
                      </span>
                      <span className="text-xs text-muted-foreground mt-0.5 ml-[26px] leading-tight">
                        {link.description}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </aside>

            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

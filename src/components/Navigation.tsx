"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tea Shop", href: "/tea-shop" },
  { name: "Restaurant", href: "/restaurant" },
  { name: "Textiles", href: "/textiles" },
  { name: "Rentals", href: "/rentals" },
  { name: "Cricket", href: "/cricket" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-3",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-primary text-white p-2 rounded-lg font-headline font-bold text-xl tracking-tighter">
            VJ
          </div>
          <span className="font-headline font-bold text-xl md:text-2xl hidden sm:inline-block">
            Palace Hub
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-2 rounded-md text-sm font-medium hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button variant="default" className="ml-4 bg-primary hover:bg-primary/90 text-white" asChild>
            <Link href="/admin/marketing">Marketing Portal</Link>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 space-y-2 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-md text-base font-medium hover:bg-muted transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-border mt-2">
            <Button className="w-full bg-primary" asChild onClick={() => setIsOpen(false)}>
              <Link href="/admin/marketing">Marketing Portal</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
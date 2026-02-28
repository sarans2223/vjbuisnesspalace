import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Coffee, 
  UtensilsCrossed, 
  ShoppingBag, 
  Home as HomeIcon, 
  Trophy, 
  ArrowRight,
  Award,
  Users,
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const businesses = [
  {
    title: "VJ Tea Shop",
    description: "Traditional CHITHODE flavors meets modern brewing techniques.",
    icon: Coffee,
    href: "/tea-shop",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "VJ Family Restaurant",
    description: "Experience the true taste of home with our authentic South Indian meals.",
    icon: UtensilsCrossed,
    href: "/restaurant",
    color: "bg-red-500/10 text-red-500",
  },
  {
    title: "VJ Textiles",
    description: "Premium ethnic wear and modern outfits for every occasion.",
    icon: ShoppingBag,
    href: "/textiles",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "VJ Rental House",
    description: "High-quality residential and commercial spaces in prime locations.",
    icon: HomeIcon,
    href: "/rentals",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "VJ Cricket Equipment",
    description: "Fuel your passion with world-class professional cricket gear.",
    icon: Trophy,
    href: "/cricket",
    color: "bg-emerald-500/10 text-emerald-500",
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-tea')?.imageUrl || "https://picsum.photos/seed/tea/1920/1080";
  const legacyImage = PlaceHolderImages.find(img => img.id === 'legacy-image')?.imageUrl || "https://picsum.photos/seed/legacy/800/600";

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Hero background"
            fill
            className="object-cover opacity-40"
            priority
            data-ai-hint="south indian tea culture"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 animate-fade-in-up">
          <h1 className="font-headline font-bold text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight leading-tight">
            The Palace of <span className="text-accent italic">Excellence</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
            CHITHODE's premier multi-business portal, bringing together tradition, quality, and modern sophistication under one grand roof.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[200px] h-14 text-lg" asChild>
              <Link href="#divisions">Explore Divisions</Link>
            </Button>
            <Button size="lg" variant="outline" className="min-w-[200px] h-14 text-lg border-accent text-accent hover:bg-accent/10" asChild>
              <Link href="/about">Our Legacy</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 px-4 md:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-xl group-hover:bg-primary/30 transition-all duration-500" />
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <Image
                src={legacyImage}
                alt="VJ Palace Legacy"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint="vintage tea stall photography"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-background p-8 rounded-xl shadow-2xl hidden md:block">
              <p className="font-headline font-bold text-4xl">25+</p>
              <p className="font-semibold">Years of Trust</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 text-accent font-bold tracking-widest uppercase text-sm">
              <div className="h-px w-8 bg-accent" />
              <span>Our Legacy</span>
            </div>
            <h2 className="font-headline font-bold text-4xl md:text-5xl leading-tight">
              From a Humble Tea Stall to a Business Empire
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Started as a small traditional tea shop in the heart of CHITHODE, the VJ brand has grown through decades of unwavering commitment to quality and customer trust. What began with brewing the perfect cup of Kumbakonam Filter Coffee has now blossomed into a multi-faceted palace of businesses.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/20 rounded-lg text-accent">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Quality Stamps</h4>
                  <p className="text-sm text-muted-foreground">Certified excellence across all our service divisions.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/20 rounded-lg text-accent">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">1M+ Happy Clients</h4>
                  <p className="text-sm text-muted-foreground">Served millions with the same warmth since day one.</p>
                </div>
              </div>
            </div>
            <Button variant="link" className="p-0 h-auto text-accent text-lg hover:text-accent/80 group" asChild>
              <Link href="/about" className="flex items-center">
                Read full story <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Business Divisions Grid */}
      <section id="divisions" className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline font-bold text-4xl md:text-5xl">The Business Palace</h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
            Experience premium services across our five distinct business divisions, each tailored for excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businesses.map((biz, idx) => (
            <Link key={idx} href={biz.href} className="group">
              <Card className="h-full border-border hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(124,209,232,0.1)] bg-card overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <biz.icon size={120} />
                </div>
                <CardContent className="p-8 h-full flex flex-col">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300", biz.color)}>
                    <biz.icon size={32} />
                  </div>
                  <h3 className="font-headline font-bold text-2xl mb-4 group-hover:text-accent transition-colors">{biz.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-grow leading-relaxed">{biz.description}</p>
                  <div className="flex items-center text-sm font-bold uppercase tracking-widest text-accent group-hover:underline">
                    Explore Division <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-white">
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="font-headline font-bold text-4xl md:text-5xl">Ready to Experience the VJ Standard?</h2>
            <p className="text-xl text-primary-foreground/80">
              Whether it's a refreshing cup of tea or a premium rental space, we are here to serve you with excellence.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-accent text-background hover:bg-white h-14 px-10 text-lg font-bold" asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-10 text-lg" asChild>
                <Link href="/restaurant">Book a Table</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

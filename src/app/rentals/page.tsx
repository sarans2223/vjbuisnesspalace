import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Maximize2, Building2, Briefcase, Key } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

const properties = [
  {
    type: "Commercial",
    title: "Prime Retail Space - Main Road",
    location: "Chittoor Center",
    size: "1,200 sq.ft",
    features: ["Facing Main Road", "Parking Available", "High Visibility"],
    imageHint: "retail storefront commercial building"
  },
  {
    type: "Residential",
    title: "Modern 3BHK Family Apartment",
    location: "Reddy Colony, Chittoor",
    size: "1,800 sq.ft",
    features: ["Semi-Furnished", "24/7 Water Supply", "Secure Gated Community"],
    imageHint: "luxury apartment exterior"
  },
  {
    type: "Commercial",
    title: "Office Space / Co-working HUB",
    location: "Near Railway Station",
    size: "800 sq.ft",
    features: ["Broadband Ready", "AC Installed", "Meeting Rooms"],
    imageHint: "modern office space interior"
  },
];

export default function RentalsPage() {
  return (
    <div className="flex flex-col w-full pb-20">
      <section className="bg-primary/5 py-32 px-4 md:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Badge className="bg-primary text-white">PROFESSIONAL & TRUSTED</Badge>
            <h1 className="font-headline font-bold text-5xl md:text-7xl leading-tight text-white">
              VJ Rental <span className="text-accent">Places</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Finding the perfect space for your business or family is now easier. We manage high-quality properties across the most sought-after locations in Chittoor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 bg-accent text-background font-bold" asChild>
                <Link href="/contact">View All Listings</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 border-accent text-accent">Submit Property</Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-accent/20">
            <Image 
              src="https://picsum.photos/seed/rentals-hero/1200/800" 
              alt="Rentals" 
              fill 
              className="object-cover" 
              data-ai-hint="modern commercial building chittoor"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24 space-y-24">
        {/* Why choose us */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: "Verified Listings", icon: Building2 },
            { title: "Transparent Pricing", icon: Briefcase },
            { title: "Legal Assistance", icon: Key },
            { title: "Prime Locations", icon: MapPin },
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4 group">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto transition-all duration-300 group-hover:bg-accent group-hover:text-background text-accent">
                <item.icon size={28} />
              </div>
              <h4 className="font-bold text-lg">{item.title}</h4>
            </div>
          ))}
        </div>

        {/* Listings */}
        <section className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-headline font-bold text-4xl md:text-5xl">Featured Properties</h2>
              <p className="text-muted-foreground text-lg">Recently added premium spaces in Chittoor.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full">All</Button>
              <Button variant="secondary" className="rounded-full">Commercial</Button>
              <Button variant="secondary" className="rounded-full">Residential</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop, i) => (
              <Card key={i} className="overflow-hidden border-border bg-card group flex flex-col h-full">
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/prop${i}/800/600`} 
                    alt={prop.title} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={prop.imageHint}
                  />
                  <Badge className="absolute top-4 left-4 bg-background/80 backdrop-blur-md text-foreground border-none">
                    {prop.type}
                  </Badge>
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center text-accent text-sm font-bold mb-2">
                    <MapPin size={14} className="mr-1" /> {prop.location}
                  </div>
                  <CardTitle className="font-headline text-2xl group-hover:text-accent transition-colors">{prop.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-6 flex-grow flex flex-col">
                  <div className="flex items-center justify-between text-muted-foreground border-y border-border py-4">
                    <div className="flex items-center gap-2">
                      <Maximize2 size={16} />
                      <span className="text-sm">{prop.size}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-sm font-bold text-green-500">Available</span>
                    </div>
                  </div>
                  <ul className="space-y-2 flex-grow">
                    {prop.features.map((f, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white mt-auto" asChild>
                    <Link href="/contact">Enquire Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
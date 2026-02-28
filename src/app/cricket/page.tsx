import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Target, Zap, Award, Star } from "lucide-react";
import Link from "next/link";

const products = [
  { name: "English Willow Pro Bat", price: "₹12,999", tag: "BEST SELLER", icon: Trophy, hint: "professional cricket bat" },
  { name: "Full Protection Gear Kit", price: "₹6,499", tag: "POPULAR", icon: Target, hint: "cricket protective gear set" },
  { name: "VJ Signature Spike Shoes", price: "₹3,299", tag: "NEW ARRIVAL", icon: Zap, hint: "cricket spikes shoes" },
  { name: "Premium Leather Balls (Pack of 6)", price: "₹2,199", tag: "MUST HAVE", icon: Award, hint: "red leather cricket balls" },
];

export default function CricketPage() {
  return (
    <div className="flex flex-col w-full pb-20">
      {/* Sporty Hero */}
      <section className="relative h-[80vh] flex items-center justify-center pt-20 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image 
            src="https://picsum.photos/seed/cricket-stadium/1920/1080" 
            alt="Cricket Stadium" 
            fill 
            className="object-cover" 
            data-ai-hint="cricket stadium floodlights"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl px-4 md:px-8 flex flex-col items-center text-center space-y-8 animate-fade-in-up">
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center animate-pulse">
            <Trophy size={48} className="text-background" />
          </div>
          <h1 className="font-headline font-extrabold text-6xl md:text-9xl tracking-tighter italic uppercase text-white">
            VJ <span className="text-accent">Cricket</span> Shop
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-accent tracking-widest uppercase italic">
            Fueling Chittoor's Champions
          </p>
          <div className="pt-4">
            <Button size="lg" className="bg-accent text-background hover:bg-white h-16 px-12 text-xl font-black uppercase italic tracking-widest shadow-[0_0_30px_rgba(124,209,232,0.4)]" asChild>
              <Link href="#shop">Shop Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24 space-y-32">
        {/* Academy Tie-ups */}
        <section className="bg-card border-2 border-accent/20 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <Badge className="bg-accent text-background font-bold px-4 py-1.5">OFFICIAL PARTNER</Badge>
              <h2 className="font-headline font-bold text-4xl">Local Cricket Academy Tie-ups</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We are proud to be the exclusive equipment partner for major cricket academies in the Chittoor district. Special discounts available for academy students and professional club members.
              </p>
              <div className="flex gap-4">
                <Button className="bg-primary text-white">Partner with Us</Button>
                <Button variant="outline" className="border-accent text-accent">Student Discount</Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-muted rounded-2xl flex items-center justify-center p-4">
                  <div className="w-full h-full relative opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                    <Image src={`https://picsum.photos/seed/logo${i}/200/200`} alt="Academy Logo" fill className="object-contain" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section id="shop" className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="font-headline font-extrabold text-5xl italic uppercase tracking-tighter">Pro Gear Collection</h2>
            <div className="h-2 w-24 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((item, i) => (
              <Card key={i} className="bg-card border-border hover:border-accent group relative overflow-hidden h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image 
                    src={`https://picsum.photos/seed/gear${i}/600/600`} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={item.hint}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-accent text-background font-bold border-none shadow-lg">{item.tag}</Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4 flex-grow flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-accent transition-colors">{item.name}</h3>
                    <div className="flex text-yellow-500"><Star size={14} fill="currentColor" /></div>
                  </div>
                  <p className="text-3xl font-headline font-black text-white">{item.price}</p>
                  <Button className="w-full bg-accent text-background font-bold hover:bg-white mt-auto">Add to Cart</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
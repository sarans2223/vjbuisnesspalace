import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Users, Star, ChefHat } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

const categories = [
  {
    name: "South Indian Meals",
    items: [
      { name: "Full Meals (Banana Leaf)", price: "₹120", desc: "Rice, Sambar, Rasam, 3 Poriyals, Curd, Appalam, Sweet." },
      { name: "Mini Meals", price: "₹80", desc: "Variety Rice, Poriyal, Curd Rice, Appalam." },
    ]
  },
  {
    name: "Biryani Specials",
    items: [
      { name: "VJ Special Mutton Biryani", price: "₹240", desc: "Seeraga Samba rice with tender mutton pieces." },
      { name: "Ambur Chicken Biryani", price: "₹180", desc: "Traditional Ambur style spicy chicken biryani." },
      { name: "Vegetable Biryani", price: "₹140", desc: "Fragrant rice with assorted farm fresh vegetables." },
    ]
  },
  {
    name: "Tiffin Specials",
    items: [
      { name: "Ghee Roast Dosa", price: "₹70", desc: "Crispy dosa with aromatic ghee." },
      { name: "Sambar Vada (2 Pcs)", price: "₹50", desc: "Deep fried lentil donuts soaked in spicy sambar." },
    ]
  }
];

export default function RestaurantPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-restaurant')?.imageUrl || "https://picsum.photos/seed/restaurant/1920/1080";

  return (
    <div className="flex flex-col w-full pb-20">
      <section className="relative h-[70vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image src={heroImg} alt="VJ Restaurant" fill className="object-cover opacity-50" data-ai-hint="south indian meal banana leaf" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl space-y-6">
          <div className="inline-flex items-center space-x-2 text-accent bg-accent/10 px-4 py-2 rounded-full border border-accent/20">
            <ChefHat size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Taste of Home</span>
          </div>
          <h1 className="font-headline font-bold text-6xl md:text-8xl">VJ Family Restaurant</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">Authentic recipes passed through generations, served with love in CHITHODE.</p>
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-background font-bold h-14 px-8 hover:bg-white" asChild>
              <Link href="/contact">Book a Table</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 border-white text-white hover:bg-white/10" asChild>
              <Link href="#menu">Digital Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 mt-24">
        {/* Today's Special Banner */}
        <section className="bg-primary/20 rounded-3xl p-10 border border-primary relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="space-y-3">
              <Badge className="bg-accent text-background mb-2">TODAY'S SPECIAL</Badge>
              <h2 className="font-headline font-bold text-4xl">Nellore Fish Curry & Steamed Rice</h2>
              <p className="text-muted-foreground text-lg">Tangy, spicy, and perfectly cooked traditional fish curry served with hot steaming rice.</p>
            </div>
            <div className="shrink-0 text-center">
              <p className="text-5xl font-headline font-bold text-accent">₹180</p>
              <p className="text-sm uppercase tracking-widest text-muted-foreground mt-2 font-bold">LIMITED SERVINGS</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Family Seating", desc: "Spacious and comfortable seating for large families.", icon: Users },
            { title: "Pure Ingredients", desc: "No artificial colors or preservatives. Just like home.", icon: Utensils },
            { title: "Top Rated", desc: "Ranked CHITHODE's #1 Family Restaurant on popular platforms.", icon: Star },
          ].map((f, i) => (
            <div key={i} className="bg-card p-8 rounded-2xl border border-border hover:border-accent/50 transition-colors">
              <f.icon className="text-accent mb-6" size={32} />
              <h3 className="font-headline font-bold text-2xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Menu Section */}
        <section id="menu" className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="font-headline font-bold text-4xl md:text-5xl">Digital Menu</h2>
            <p className="text-muted-foreground text-lg">Quality food at prices that make sense.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {categories.map((cat, i) => (
              <div key={i} className="space-y-6">
                <h3 className="font-headline font-bold text-3xl border-b border-border pb-4 text-accent">{cat.name}</h3>
                <div className="space-y-8">
                  {cat.items.map((item, j) => (
                    <div key={j} className="flex justify-between items-start gap-4 group">
                      <div className="space-y-1">
                        <h4 className="font-bold text-xl group-hover:text-accent transition-colors">{item.name}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="font-headline font-bold text-xl text-accent shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

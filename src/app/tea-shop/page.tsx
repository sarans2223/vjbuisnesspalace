import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Coffee, Flame, ThumbsUp, Star, Clock, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const menu = {
  teas: [
    { name: "Special Lemon Tea", price: "₹15", desc: "Refreshing citrus burst with honey.", icon: "🍋" },
    { name: "Black Tea", price: "₹12", desc: "Pure, strong, and invigorating.", icon: "☕" },
    { name: "VJ Roast Tea", price: "₹20", desc: "Our signature blend, slowly roasted.", icon: "🔥" },
    { name: "Mustard Tea", price: "₹25", desc: "Unique traditional spice blend.", icon: "🌿" },
    { name: "Carbon Tea", price: "₹30", desc: "Deep, intense charcoal brewed flavor.", icon: "🌑" },
  ],
  coffee: [
    { name: "Regular Coffee", price: "₹15", desc: "Smooth daily brew.", icon: "☕" },
    { name: "Filter Coffee", price: "₹20", desc: "Traditional South Indian style.", icon: "🥛" },
    { name: "Kumbakonam Filter Coffee", price: "₹35", desc: "The ultimate aromatic experience.", icon: "✨" },
  ],
  milkDrinks: [
    { name: "Rose Milk", price: "₹25", desc: "Chilled and floral goodness.", icon: "🌹" },
    { name: "Badam Milk", price: "₹30", desc: "Rich almond energy drink.", icon: "🥜" },
    { name: "Spiced Buttermilk", price: "₹20", desc: "Classic digestive summer treat.", icon: "🧊" },
  ],
};

export default function TeaShopPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-tea')?.imageUrl || "https://picsum.photos/seed/teashop/1920/1080";
  const itemImg = PlaceHolderImages.find(img => img.id === 'tea-menu-item')?.imageUrl || "https://picsum.photos/seed/item/400/400";

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src={heroImg} alt="VJ Tea Shop" fill className="object-cover opacity-60" data-ai-hint="indian tea cafe" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl space-y-6">
          <Badge className="bg-accent text-background px-4 py-1.5 text-sm font-bold animate-bounce">
            CHITHODE'S FAVORITE
          </Badge>
          <h1 className="font-headline font-bold text-5xl md:text-7xl">VJ Tea Shop</h1>
          <p className="text-xl md:text-2xl text-muted-foreground italic">
            "Where tradition meets the perfect brew."
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-20 relative z-20 space-y-16">
        {/* Quality Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Fresh Preparation", icon: Flame, color: "bg-orange-500" },
            { label: "Affordable Prices", icon: ThumbsUp, color: "bg-blue-500" },
            { label: "Quality Ingredients", icon: Star, color: "bg-yellow-500" },
            { label: "Quick Service", icon: Zap, color: "bg-purple-500" },
          ].map((item, i) => (
            <Card key={i} className="bg-card border-none shadow-xl">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                <div className={`${item.color} p-3 rounded-full text-white`}>
                  <item.icon size={24} />
                </div>
                <span className="font-bold">{item.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Combo of the Day */}
        <section className="bg-accent/10 rounded-3xl p-8 md:p-12 border border-accent/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
            <Coffee size={200} />
          </div>
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="relative w-48 h-48 shrink-0">
              <div className="absolute -inset-4 bg-accent/20 rounded-full blur-2xl animate-pulse" />
              <Image src={itemImg} alt="Combo" fill className="object-cover rounded-full border-4 border-accent" />
            </div>
            <div className="space-y-4">
              <Badge className="bg-accent text-background">COMBO OF THE DAY</Badge>
              <h2 className="font-headline font-bold text-4xl">Kumbakonam Special & Hot Vada</h2>
              <p className="text-lg text-muted-foreground">The perfect evening snack. Authentic filter coffee paired with two crispy, hot medu vadas served with ginger chutney.</p>
              <div className="flex items-center gap-6 pt-2">
                <span className="text-4xl font-headline font-bold text-accent">₹45</span>
                <span className="text-muted-foreground line-through">₹55</span>
                <Badge variant="outline" className="border-accent text-accent">SAVE 18%</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* specialty teas */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <Flame className="text-accent" />
              <h3 className="font-headline font-bold text-3xl">Specialty Teas</h3>
            </div>
            <div className="space-y-4">
              {menu.teas.map((item, i) => (
                <div key={i} className="flex justify-between items-center group p-3 hover:bg-muted rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold group-hover:text-accent transition-colors">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-headline font-bold text-accent">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coffee */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <Coffee className="text-accent" />
              <h3 className="font-headline font-bold text-3xl">Filter Coffee</h3>
            </div>
            <div className="space-y-4">
              {menu.coffee.map((item, i) => (
                <div key={i} className="flex justify-between items-center group p-3 hover:bg-muted rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold group-hover:text-accent transition-colors">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-headline font-bold text-accent">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Milk Drinks */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <Clock className="text-accent" />
              <h3 className="font-headline font-bold text-3xl">Milk Drinks</h3>
            </div>
            <div className="space-y-4">
              {menu.milkDrinks.map((item, i) => (
                <div key={i} className="flex justify-between items-center group p-3 hover:bg-muted rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold group-hover:text-accent transition-colors">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-headline font-bold text-accent">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

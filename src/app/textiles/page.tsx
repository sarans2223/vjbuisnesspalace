import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingBag, Sparkles, Heart } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const gallery = [
  { title: "Kanchipuram Silks", hint: "silk saree kanjivaram" },
  { title: "Traditional Dhotis", hint: "indian dhoti men" },
  { title: "Modern Kurtas", hint: "designer kurta fashion" },
  { title: "Ethnic Suits", hint: "salwar kameez traditional" },
  { title: "Wedding Collection", hint: "wedding dress indian" },
  { title: "Kids Ethnic Wear", hint: "kids indian clothing" },
];

export default function TextilesPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-textiles')?.imageUrl || "https://picsum.photos/seed/textiles/1920/1080";

  return (
    <div className="flex flex-col w-full pb-20">
      <section className="relative h-[60vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src={heroImg} alt="VJ Textiles" fill className="object-cover opacity-60 scale-105" data-ai-hint="beautiful indian textiles sarees" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 flex flex-col items-start space-y-6">
          <Badge className="bg-purple-600 text-white px-4 py-1.5 rounded-full text-sm">TRADITION & ELEGANCE</Badge>
          <h1 className="font-headline font-bold text-6xl md:text-8xl leading-tight">VJ Textiles</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">Discover the finest silk sarees and modern ethnic wear, handpicked for Chittoor's fashion-forward families.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24 space-y-24">
        {/* Seasonal Discount */}
        <section className="bg-gradient-to-r from-purple-900/40 to-indigo-900/40 rounded-3xl p-10 border border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="font-headline font-bold text-4xl">Wedding Season Special</h2>
            <p className="text-xl text-muted-foreground">Up to <span className="text-accent font-bold text-3xl">30% OFF</span> on all Wedding Silk Collections.</p>
          </div>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white h-14 px-10 text-lg">Shop Collection</Button>
        </section>

        {/* Quality Promises */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Quality Promise", desc: "100% genuine silk and premium quality fabrics.", icon: CheckCircle2 },
            { title: "Trending Fashion", desc: "Weekly updates with the latest patterns and styles.", icon: Sparkles },
            { title: "Best Value", desc: "Wholesale prices directly to our local retail customers.", icon: ShoppingBag },
          ].map((item, i) => (
            <div key={i} className="flex items-start space-x-6 bg-card p-8 rounded-2xl border border-border">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                <item.icon size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="font-headline font-bold text-2xl">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Grid */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="font-headline font-bold text-4xl md:text-5xl">Our Signature Collection</h2>
            <p className="text-muted-foreground text-xl">Crafted with tradition, designed for you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.map((item, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer">
                <Image 
                  src={`https://picsum.photos/seed/textile${i}/600/800`} 
                  alt={item.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  data-ai-hint={item.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h4 className="font-headline font-bold text-2xl mb-2">{item.title}</h4>
                  <div className="flex items-center text-accent font-bold text-sm">
                    VIEW DETAILS <Sparkles className="ml-2 w-4 h-4" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 p-2 bg-background/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-5 h-5 text-purple-500" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-white p-2 rounded-lg font-headline font-bold text-xl tracking-tighter">
              VJ
            </div>
            <span className="font-headline font-bold text-2xl">Palace Hub</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The heart of Chittoor's business excellence. From our roots in traditional tea stalls to a diversified business empire, VJ Palace Hub stands for quality, legacy, and trust.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="p-2 bg-muted rounded-full hover:bg-accent transition-colors">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="p-2 bg-muted rounded-full hover:bg-accent transition-colors">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="p-2 bg-muted rounded-full hover:bg-accent transition-colors">
              <Twitter size={20} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline font-semibold text-xl mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/tea-shop" className="hover:text-accent transition-colors">VJ Tea Shop</Link></li>
            <li><Link href="/restaurant" className="hover:text-accent transition-colors">VJ Family Restaurant</Link></li>
            <li><Link href="/textiles" className="hover:text-accent transition-colors">VJ Textiles</Link></li>
            <li><Link href="/rentals" className="hover:text-accent transition-colors">VJ Rental House</Link></li>
            <li><Link href="/cricket" className="hover:text-accent transition-colors">VJ Cricket Equipment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-semibold text-xl mb-6">Support</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-accent transition-colors">Our Legacy</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
            <li><Link href="/admin/marketing" className="hover:text-accent transition-colors">Internal Marketing Tool</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-semibold text-xl mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
              <span>Main Road, Chittoor, Andhra Pradesh - 517001</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-accent shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-accent shrink-0" />
              <span>info@vjpalacehub.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-border pt-8 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} VJ Marketing & Business Palace. All rights reserved.</p>
        <p className="mt-2 font-headline italic">Excellence in every cup, every fabric, every home.</p>
      </div>
    </footer>
  );
}
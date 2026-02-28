import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full pb-20 pt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge className="bg-accent text-background mb-4">GET IN TOUCH</Badge>
          <h1 className="font-headline font-bold text-5xl md:text-7xl">Connect With The Palace</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have a question about our restaurant, textiles, or rental properties? Our dedicated team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "Visit Us", details: "Main Road, Chittoor, Andhra Pradesh - 517001", icon: MapPin },
                { title: "Call Us", details: "+91 98765 43210", icon: Phone },
                { title: "Email Us", details: "info@vjpalacehub.com", icon: Mail },
                { title: "Hours", details: "Mon - Sun: 6:00 AM - 10:00 PM", icon: Clock },
              ].map((item, i) => (
                <Card key={i} className="bg-card border-border hover:border-accent transition-colors">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="p-3 bg-primary/20 rounded-lg text-accent">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.details}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="aspect-square relative rounded-3xl overflow-hidden border-2 border-border grayscale hover:grayscale-0 transition-all duration-700">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.986745166453!2d79.110292!3d13.217175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad910403310931%3A0xc6d79e5d4e1169a8!2sChittoor%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-8 bg-card border-border shadow-2xl overflow-hidden">
            <div className="bg-primary p-8 md:p-12 text-white">
              <h2 className="font-headline font-bold text-4xl mb-4">Send us a Message</h2>
              <p className="text-primary-foreground/80">Fill out the form below and we'll get back to you within 24 hours.</p>
            </div>
            <CardContent className="p-8 md:p-12">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="h-12 bg-background border-border focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="h-12 bg-background border-border focus:ring-accent" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="subject">Inquiry Subject</Label>
                  <Input id="subject" placeholder="e.g., Table Booking for 5" className="h-12 bg-background border-border focus:ring-accent" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="Tell us more about your request..." className="min-h-[150px] bg-background border-border focus:ring-accent" />
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button className="w-full h-14 bg-accent text-background font-bold text-lg hover:bg-white transition-all shadow-lg hover:shadow-accent/20">
                    <Send className="mr-2 h-5 w-5" /> Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
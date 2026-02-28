"use client";

import * as React from "react";
import { generateMarketingContent, type AIMarketingContentGeneratorInput, type AIMarketingContentGeneratorOutput } from "@/ai/flows/ai-marketing-content-generator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MarketingToolPage() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<AIMarketingContentGeneratorOutput | null>(null);

  const [form, setForm] = React.useState<AIMarketingContentGeneratorInput>({
    businessName: "VJ Tea Shop",
    contentType: "slogan",
    productServiceDescription: "",
    targetAudience: "Families in Chittoor",
    location: "Chittoor, Andhra Pradesh",
    currentOfferings: "",
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.productServiceDescription) {
      toast({ title: "Please describe the product/service" });
      return;
    }

    setLoading(true);
    try {
      const output = await generateMarketingContent(form);
      setResult(output);
      toast({ title: "Content Generated Successfully!" });
    } catch (error) {
      console.error(error);
      toast({ title: "Failed to generate content", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 space-y-12 pt-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <Badge variant="outline" className="text-accent border-accent">Internal Admin Tool</Badge>
          <h1 className="font-headline font-bold text-4xl md:text-5xl flex items-center gap-3">
            GenAI Marketing <Sparkles className="text-accent" />
          </h1>
          <p className="text-muted-foreground text-lg">Generate promotional copy, SEO metadata, and slogans for VJ businesses.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Card className="lg:col-span-5 bg-card border-border h-fit">
          <CardHeader>
            <CardTitle>Content Parameters</CardTitle>
            <CardDescription>Fill in the details to generate high-quality marketing copy.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-2">
                <Label>Business Division</Label>
                <Select value={form.businessName} onValueChange={(v) => setForm({ ...form, businessName: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="VJ Tea Shop">VJ Tea Shop</SelectItem>
                    <SelectItem value="VJ Family Restaurant">VJ Family Restaurant</SelectItem>
                    <SelectItem value="VJ Textiles">VJ Textiles</SelectItem>
                    <SelectItem value="VJ Rental House">VJ Rental House</SelectItem>
                    <SelectItem value="VJ Cricket Equipment Shop">VJ Cricket Equipment Shop</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Content Type</Label>
                <Select value={form.contentType} onValueChange={(v: any) => setForm({ ...form, contentType: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="slogan">Brand Slogan</SelectItem>
                    <SelectItem value="promotional-slogan">Promotional Slogan</SelectItem>
                    <SelectItem value="seo-description">SEO Meta Description</SelectItem>
                    <SelectItem value="daily-special">Daily Special Copy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Product / Service Description</Label>
                <Textarea 
                  placeholder="e.g., Kumbakonam Filter Coffee or 3BHK Rental House"
                  value={form.productServiceDescription}
                  onChange={(e) => setForm({ ...form, productServiceDescription: e.target.value })}
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label>Target Audience (Optional)</Label>
                <Input 
                  placeholder="e.g., local cricket enthusiasts"
                  value={form.targetAudience}
                  onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full bg-accent text-background font-bold h-12" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Generate Content
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-7 space-y-8">
          {result ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <Card className="bg-primary/10 border-accent/30 overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-accent/20">
                  <CardTitle className="text-accent">Primary Content</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => copyToClipboard(result.generatedCopy)}>
                    <Copy size={18} />
                  </Button>
                </CardHeader>
                <CardContent className="p-8">
                  <p className="text-2xl font-headline italic leading-relaxed text-white">
                    "{result.generatedCopy}"
                  </p>
                </CardContent>
              </Card>

              {result.otherVariations && result.otherVariations.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-headline font-bold text-2xl flex items-center gap-2">
                    Alternative Variations
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {result.otherVariations.map((v, i) => (
                      <Card key={i} className="bg-card border-border hover:border-accent transition-colors cursor-pointer" onClick={() => copyToClipboard(v)}>
                        <CardContent className="p-6 flex justify-between items-center gap-4">
                          <p className="text-muted-foreground">{v}</p>
                          <Copy size={14} className="shrink-0 text-muted-foreground" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-border rounded-3xl space-y-4">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                <Sparkles size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="font-headline font-bold text-2xl">Ready to Generate</h3>
                <p className="text-muted-foreground max-w-sm">Adjust the parameters and hit generate to see AI magic. Your generated content will appear here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
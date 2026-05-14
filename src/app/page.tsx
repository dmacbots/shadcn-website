"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState<string>("");

  const features = [
    {
      title: "Fast Performance",
      description: "Built with Next.js for lightning-fast page loads and optimal performance.",
      icon: "⚡",
    },
    {
      title: "Modern UI",
      description: "Beautiful components powered by shadcn/ui and Radix primitives.",
      icon: "🎨",
    },
    {
      title: "Type Safe",
      description: "Fully typed with TypeScript for better developer experience.",
      icon: "✅",
    },
  ];

  const handleFeatureSelect = (value: string | null) => {
    setSelectedFeature(value || "");
    if (value) toast.success(`Selected: ${value}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <Toaster position="top-right" />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl mb-6">
          Build Something
          <span className="text-blue-600 dark:text-blue-400"> Amazing</span>
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
          A modern React website built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.
        </p>
        <div className="flex gap-4 justify-center">
          <Dialog>
            <DialogTrigger>
              <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-12 px-8 text-lg">
                Get Started
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Welcome!</DialogTitle>
                <DialogDescription>
                  This is a demo dialog component. Click the button below to continue.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button onClick={() => toast("Closing dialog...")}>Got it!</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-2">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Interactive Component</CardTitle>
            <CardDescription>
              Select a feature to see the dialog in action
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select onValueChange={handleFeatureSelect} value={selectedFeature}>
              <SelectTrigger>
                <SelectValue placeholder="Select a feature" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fast">⚡ Fast Performance</SelectItem>
                <SelectItem value="modern">🎨 Modern UI</SelectItem>
                <SelectItem value="type-safe">✅ Type Safe</SelectItem>
              </SelectContent>
            </Select>
            {selectedFeature && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                You selected: <span className="font-semibold text-blue-600 dark:text-blue-400">{selectedFeature}</span>
              </p>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={() => toast("Form submitted!")}>Submit</Button>
          </CardFooter>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="container mx-auto px-4 text-center text-zinc-600 dark:text-zinc-400">
          <p>Built with Next.js & shadcn/ui</p>
        </div>
      </footer>
    </div>
  );
}

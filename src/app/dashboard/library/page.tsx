
"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Download, Search, ChevronLeft, X, BookCheck, MessageSquareQuote, HelpCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const categories = [
  { id: "class-1", label: "Class 1" },
  { id: "class-2", label: "Class 2" },
  { id: "class-3", label: "Class 3" },
  { id: "class-4", label: "Class 4" },
  { id: "class-5", label: "Class 5" },
];

const subjects = ["Mathematics", "English", "Hindi", "EVS / Science"];

const mockBooks = [
  // Class 1
  { id: 101, title: "Math Magic (Class 1) - AI Edition", author: "AI Simplified", category: "class-1", subject: "Mathematics", image: "https://picsum.photos/seed/c1m/300/400", rating: 4.8 },
  { id: 102, title: "Marigold English (Class 1) - AI Edition", author: "AI Simplified", category: "class-1", subject: "English", image: "https://picsum.photos/seed/c1e/300/400", rating: 4.9 },
  { id: 103, title: "Rimjhim Hindi (Class 1) - AI Edition", author: "AI Simplified", category: "class-1", subject: "Hindi", image: "https://picsum.photos/seed/c1h/300/400", rating: 4.7 },
  
  // Class 2
  { id: 201, title: "Math Magic (Class 2) - AI Edition", author: "AI Simplified", category: "class-2", subject: "Mathematics", image: "https://picsum.photos/seed/c2m/300/400", rating: 4.8 },
  { id: 202, title: "Marigold English (Class 2) - AI Edition", author: "AI Simplified", category: "class-2", subject: "English", image: "https://picsum.photos/seed/c2e/300/400", rating: 4.9 },
  { id: 203, title: "Rimjhim Hindi (Class 2) - AI Edition", author: "AI Simplified", category: "class-2", subject: "Hindi", image: "https://picsum.photos/seed/c2h/300/400", rating: 4.7 },

  // Class 3
  { id: 301, title: "Math Magic (Class 3) - AI Edition", author: "AI Simplified", category: "class-3", subject: "Mathematics", image: "https://picsum.photos/seed/c3m/300/400", rating: 4.8 },
  { id: 302, title: "Looking Around EVS (Class 3) - AI Edition", author: "AI Simplified", category: "class-3", subject: "EVS / Science", image: "https://picsum.photos/seed/c3evs/300/400", rating: 4.9 },
  
  // Class 4
  { id: 401, title: "Math Magic (Class 4) - AI Edition", author: "AI Simplified", category: "class-4", subject: "Mathematics", image: "https://picsum.photos/seed/c4m/300/400", rating: 4.8 },
  { id: 402, title: "Looking Around EVS (Class 4) - AI Edition", author: "AI Simplified", category: "class-4", subject: "EVS / Science", image: "https://picsum.photos/seed/c4evs/300/400", rating: 4.9 },

  // Class 5
  { id: 501, title: "Math Magic (Class 5) - AI Edition", author: "AI Simplified", category: "class-5", subject: "Mathematics", image: "https://picsum.photos/seed/c5m/300/400", rating: 4.8 },
  { id: 502, title: "Looking Around EVS (Class 5) - AI Edition", author: "AI Simplified", category: "class-5", subject: "EVS / Science", image: "https://picsum.photos/seed/c5evs/300/400", rating: 4.9 },
  { id: 503, title: "Marigold English (Class 5) - AI Edition", author: "AI Simplified", category: "class-5", subject: "English", image: "https://picsum.photos/seed/c5e/300/400", rating: 4.9 },
];

export default function LibraryPage() {
  const [readingBook, setReadingBook] = useState<any | null>(null);

  if (readingBook) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setReadingBook(null)} className="gap-2">
            <ChevronLeft className="h-4 w-4" /> Back to Library
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" /> Download PDF
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setReadingBook(null)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          <aside className="space-y-6">
            <Card className="overflow-hidden border-none shadow-2xl">
              <div className="relative aspect-[3/4]">
                <Image src={readingBook.image} alt={readingBook.title} fill className="object-cover" />
              </div>
            </Card>
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Chapters</h3>
              <div className="space-y-1">
                {["1. Building with Bricks", "2. Long and Short", "3. A Trip to Bhopal", "4. Tick-Tick-Tick"].map((ch) => (
                  <Button key={ch} variant="ghost" className="w-full justify-start text-sm h-10 font-medium hover:bg-primary/10">
                    {ch}
                  </Button>
                ))}
              </div>
            </div>
          </aside>

          <main className="space-y-8 pb-20">
            <section className="bg-card p-8 rounded-3xl shadow-lg border border-primary/10">
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-primary/20 text-primary border-none">AI Simplified Content</Badge>
                <Badge variant="outline">Chapter 1</Badge>
              </div>
              <h1 className="text-3xl font-headline font-bold mb-6">{readingBook.title} - Simplified</h1>
              
              <div className="prose prose-blue max-w-none space-y-8">
                <div className="bg-accent/5 p-6 rounded-2xl border-l-4 border-accent">
                  <h4 className="flex items-center gap-2 font-bold text-accent-foreground mb-3">
                    <BookCheck className="h-5 w-5" /> Concepts Explained Simply
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Imagine bricks are like Lego blocks. Each brick has a specific shape. In this chapter, we learn how to count these blocks and understand how they make strong buildings.
                    <strong> AI Note:</strong> Bricks are cuboids. They have 6 faces!
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 font-bold">
                    <MessageSquareQuote className="h-5 w-5 text-primary" /> Simplified Explanations
                  </h4>
                  <p>
                    <strong>Topic: Pattern Making.</strong> Look at your floor. Do you see shapes? Bricks can be put together to make circles, squares, or long lines. 
                    Think of it like drawing with blocks!
                  </p>
                </div>

                <div className="bg-muted/30 p-8 rounded-3xl space-y-6">
                  <h4 className="flex items-center gap-2 font-bold text-primary">
                    <HelpCircle className="h-5 w-5" /> Integrated Questions & Answers
                  </h4>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <p className="font-bold">Q1. How many faces does a brick have?</p>
                      <p className="text-primary font-medium bg-white p-3 rounded-lg shadow-sm">Ans: A brick has 6 rectangular faces.</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-bold">Q2. Can you make a circle pattern using straight bricks?</p>
                      <p className="text-primary font-medium bg-white p-3 rounded-lg shadow-sm">Ans: Yes! If we arrange them correctly in an arch, we can create circular looking patterns.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-[2.5rem] border border-primary/5">
        <div>
          <Badge className="mb-2 bg-primary/20 text-primary border-none">Class 1-5 Special</Badge>
          <h1 className="text-4xl font-headline font-bold mb-2">AI Smart Library</h1>
          <p className="text-muted-foreground text-lg">Books simplified for young minds with built-in Q&A.</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search Class 1-5 books..." className="pl-12 h-12 rounded-full bg-white shadow-xl border-none" />
        </div>
      </section>

      <Tabs defaultValue="all" className="w-full">
        <ScrollArea className="w-full">
          <TabsList className="inline-flex h-12 items-center justify-start rounded-full bg-muted/50 p-1 mb-8">
            <TabsTrigger value="all" className="rounded-full px-6">All Classes</TabsTrigger>
            {categories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id} className="rounded-full px-6">
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </ScrollArea>

        <div className="mt-4">
          <TabsContent value="all" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {mockBooks.map((book) => (
              <BookCard key={book.id} book={book} onRead={() => setReadingBook(book)} />
            ))}
          </TabsContent>
          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {mockBooks.filter(b => b.category === cat.id).map((book) => (
                <BookCard key={book.id} book={book} onRead={() => setReadingBook(book)} />
              ))}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}

function BookCard({ book, onRead }: { book: any, onRead: () => void }) {
  return (
    <Card className="group border-none shadow-none bg-transparent overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl group-hover:shadow-primary/20 transition-all duration-500">
        <Image
          src={book.image}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          data-ai-hint="colorful book cover for kids"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-6 backdrop-blur-sm">
          <Button onClick={onRead} className="w-full rounded-full h-12 font-bold shadow-lg shadow-primary/30">
            Read Now
          </Button>
          <Button variant="outline" className="w-full rounded-full h-12 bg-white/20 text-white border-white/40 backdrop-blur-md">
            <Download className="h-4 w-4 mr-2" /> PDF Edition
          </Button>
        </div>
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-primary hover:bg-white flex items-center gap-1 shadow-lg">
            <Star className="h-3 w-3 fill-primary" /> {book.rating}
          </Badge>
        </div>
      </div>
      <div className="mt-5 space-y-1">
        <div className="flex items-center justify-between">
           <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{book.subject}</span>
           <span className="text-[10px] text-muted-foreground font-medium">{book.category.toUpperCase()}</span>
        </div>
        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">{book.title}</h3>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <BookOpen className="h-3 w-3" /> Simplified for Kids
        </p>
      </div>
    </Card>
  );
}

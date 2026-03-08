import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Download, Search, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const categories = [
  { id: "school", label: "Classes 1-12" },
  { id: "ssc", label: "SSC Preparation" },
  { id: "upsc", label: "UPSC / Civil Services" },
  { id: "banking", label: "Banking & Finance" },
  { id: "notes", label: "Study Notes" },
];

const mockBooks = [
  { id: 1, title: "Mathematics - Class 10", author: "NCERT", category: "school", image: "https://picsum.photos/seed/math10/300/400" },
  { id: 2, title: "Modern Indian History", author: "Bipan Chandra", category: "upsc", image: "https://picsum.photos/seed/history/300/400" },
  { id: 3, title: "Quantitative Aptitude", author: "R.S. Aggarwal", category: "ssc", image: "https://picsum.photos/seed/aptitude/300/400" },
  { id: 4, title: "Biology - Class 12", author: "NCERT", category: "school", image: "https://picsum.photos/seed/bio12/300/400" },
  { id: 5, title: "General Awareness 2024", author: "Pathshala AI", category: "banking", image: "https://picsum.photos/seed/ga/300/400" },
  { id: 6, title: "Physics Revision Notes", author: "AI Generated", category: "notes", image: "https://picsum.photos/seed/phys/300/400" },
];

export default function LibraryPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold mb-2">Study Library</h1>
          <p className="text-muted-foreground">Access over 5,000+ books and study materials.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search titles, subjects..." className="pl-10" />
        </div>
      </section>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full overflow-x-auto justify-start h-auto p-1 bg-muted/50">
          <TabsTrigger value="all">All Resources</TabsTrigger>
          {categories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-8">
          <TabsContent value="all" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {mockBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </TabsContent>
          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {mockBooks.filter(b => b.category === cat.id).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}

function BookCard({ book }: { book: any }) {
  return (
    <Card className="group border-none shadow-none bg-transparent overflow-hidden">
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300">
        <Image
          src={book.image}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          data-ai-hint="book cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
          <Button variant="secondary" size="sm" className="w-full">
            Read Now
          </Button>
          <Button variant="outline" size="sm" className="w-full bg-white/20 text-white border-white/40">
            <Download className="h-4 w-4 mr-2" /> PDF
          </Button>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors">{book.title}</h3>
        <p className="text-xs text-muted-foreground">{book.author}</p>
      </div>
    </Card>
  );
}
import { useState, useRef } from "react";
import { useRoute, Link } from "wouter";
import { useBook, useUpdateBook, useGenerateStory } from "@/hooks/use-books";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Sparkles, Download, Loader2, Plus, Trash2, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest, queryClient } from "@/lib/queryClient";
import html2pdf from "html2pdf.js";
import { useToast } from "@/hooks/use-toast";

const CATEGORIES = [
  { id: "plot", label: "Birdeye View Plot" },
  { id: "characters", label: "Characters" },
  { id: "styling", label: "Styling" },
  { id: "research", label: "Research" }
];

export default function BookEditor() {
  const [, params] = useRoute("/books/:id");
  const bookId = parseInt(params?.id || "0");
  const { toast } = useToast();
  
  const { data: book, isLoading } = useBook(bookId);
  const updateBook = useUpdateBook();
  const generateStory = useGenerateStory();
  
  // Local state for immediate typing updates
  const [localTitle, setLocalTitle] = useState("");
  const [newIdea, setNewIdea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("plot");
  const [wordCount, setWordCount] = useState([500]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize title from book data
  const titleInitialized = useRef(false);
  if (book && !titleInitialized.current) {
    setLocalTitle(book.title || "");
    titleInitialized.current = true;
  }

  const handleTitleBlur = (value: string) => {
    if (book && book.title !== value) {
      updateBook.mutate({ id: bookId, title: value });
    }
  };

  const handleAddIdea = async () => {
    if (!newIdea.trim()) return;
    setIsSubmitting(true);
    try {
      await apiRequest("POST", `/api/books/${bookId}/ideas`, {
        category: selectedCategory,
        content: newIdea
      });
      setNewIdea("");
      await queryClient.invalidateQueries({ queryKey: [buildUrl(api.books.get.path, { id: bookId })] });
      toast({ title: "Idea added" });
    } catch (e) {
      toast({ title: "Failed to add idea", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteIdea = async (ideaId: number) => {
    try {
      await apiRequest("DELETE", `/api/ideas/${ideaId}`);
      await queryClient.invalidateQueries({ queryKey: [buildUrl(api.books.get.path, { id: bookId })] });
    } catch (e) {
      toast({ title: "Failed to delete idea", variant: "destructive" });
    }
  };

  const handleGenerate = () => {
    generateStory.mutate({ id: bookId, wordCount: wordCount[0] });
  };

  const handleExportPDF = () => {
    const element = document.getElementById("pdf-export-container");
    if (!element) return;
    html2pdf().from(element).save(`${book?.title || 'book'}.pdf`);
  };

  if (isLoading || !book) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  const ideasByCategory = (category: string) => book.ideas?.filter((i: any) => i.category === category) || [];

  return (
    <div className="min-h-screen bg-background pb-32">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b h-16 flex items-center justify-between px-8">
        <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Link>
        <Button variant="outline" onClick={handleExportPDF}><Download className="mr-2 h-4 w-4" /> Save PDF</Button>
      </nav>

      <div className="max-w-5xl mx-auto px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8" id="pdf-export-container">
          <input
            type="text"
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            onBlur={(e) => handleTitleBlur(e.target.value)}
            placeholder="Untitled Masterpiece"
            className="w-full text-4xl font-serif font-medium bg-transparent border-0 p-0 focus:ring-0 placeholder:text-muted-foreground/30 transition-all mb-4"
          />
          
          <div className="bg-muted/30 p-6 rounded-2xl space-y-4 no-print">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Add New Idea</h3>
            <div className="flex flex-col gap-4">
              <Textarea 
                placeholder="Type your idea here..." 
                value={newIdea}
                onChange={(e) => setNewIdea(e.target.value)}
                className="bg-background min-h-[240px] text-lg"
              />
              <div className="flex gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48 bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(c => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={handleAddIdea} disabled={isSubmitting || !newIdea.trim()} className="flex-1">
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Plus className="mr-2" />} Submit Idea
                </Button>
              </div>
            </div>
          </div>

          <Accordion type="multiple" className="w-full space-y-4">
            {CATEGORIES.map(cat => {
              const ideas = ideasByCategory(cat.id);
              return (
                <AccordionItem key={cat.id} value={cat.id} className="border rounded-2xl px-6 bg-card shadow-sm">
                  <AccordionTrigger className="hover:no-underline py-6">
                    <span className="text-xl font-serif">{cat.label} <span className="text-muted-foreground ml-2">({ideas.length})</span></span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 space-y-4">
                    {ideas.length === 0 ? (
                      <p className="text-muted-foreground italic">No ideas yet.</p>
                    ) : (
                      ideas.map((idea: any) => (
                        <div key={idea.id} className="group flex justify-between gap-4 p-4 rounded-xl bg-muted/50 border border-border/50">
                          <p className="whitespace-pre-wrap leading-relaxed">{idea.content}</p>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="transition-opacity h-8 w-8 text-destructive"
                            onClick={() => handleDeleteIdea(idea.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          {book.generatedStory && (
            <div className="mt-12 pt-12 border-t space-y-6">
              <h2 className="text-3xl font-serif">The Storyline</h2>
              <div className="bg-white rounded-3xl p-8 border shadow-sm">
                <p className="whitespace-pre-wrap leading-loose text-lg font-serif">{book.generatedStory}</p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 no-print">
          <div className="sticky top-24 space-y-6">
            <div className="bg-card rounded-3xl p-8 border shadow-lg space-y-6">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif">Magic Generator</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-semibold uppercase text-muted-foreground">Words</span>
                  <span className="font-mono text-sm">{wordCount}</span>
                </div>
                <Slider value={wordCount} onValueChange={setWordCount} min={100} max={5000} step={100} />
              </div>

              <Button onClick={handleGenerate} disabled={generateStory.isPending} className="w-full h-14 text-lg rounded-2xl">
                {generateStory.isPending ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />} 
                Now cook me a story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

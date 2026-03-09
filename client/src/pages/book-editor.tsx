import { useState, useEffect, useRef } from "react";
import { useRoute, Link } from "wouter";
import { useBook, useUpdateBook, useGenerateStory } from "@/hooks/use-books";
import { AutosizeTextarea } from "@/components/ui/textarea-autosize";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Sparkles, Download, Loader2, Info } from "lucide-react";
import html2pdf from "html2pdf.js";

// Debounce helper to prevent spamming the API while typing
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function BookEditor() {
  const [, params] = useRoute("/books/:id");
  const bookId = parseInt(params?.id || "0");
  
  const { data: book, isLoading } = useBook(bookId);
  const updateBook = useUpdateBook();
  const generateStory = useGenerateStory();
  
  // Local state for immediate typing updates
  const [localTitle, setLocalTitle] = useState("");
  const [localPlot, setLocalPlot] = useState("");
  const [localCharacters, setLocalCharacters] = useState("");
  const [localStyling, setLocalStyling] = useState("");
  const [localResearch, setLocalResearch] = useState("");
  const [wordCount, setWordCount] = useState([500]);
  
  // Track if data has been initialized from API to prevent overwriting local edits
  const initialized = useRef(false);

  useEffect(() => {
    if (book && !initialized.current) {
      setLocalTitle(book.title || "");
      setLocalPlot(book.plot || "");
      setLocalCharacters(book.characters || "");
      setLocalStyling(book.styling || "");
      setLocalResearch(book.research || "");
      initialized.current = true;
    }
  }, [book]);

  // Handle auto-saving on blur rather than debouncing to avoid sync issues 
  // between fast typing and slow network responses
  const handleBlur = (field: keyof typeof updateBook.variables, value: string) => {
    if (book && book[field] !== value) {
      updateBook.mutate({ id: bookId, [field]: value });
    }
  };

  const handleGenerate = () => {
    generateStory.mutate({ id: bookId, wordCount: wordCount[0] });
  };

  const handleExportPDF = () => {
    const element = document.getElementById("pdf-export-container");
    if (!element) return;
    
    const opt = {
      margin: [15, 15, 20, 15], // top, left, bottom, right
      filename: `${localTitle || 'story-idea'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
  };

  if (isLoading || !book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground transition-colors group">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="font-medium text-sm">Back to Ideas</span>
          </Link>
          
          <div className="flex items-center gap-3">
            {updateBook.isPending && (
              <span className="text-xs text-muted-foreground flex items-center">
                <Loader2 className="w-3 h-3 animate-spin mr-1.5" />
                Saving...
              </span>
            )}
            <Button 
              variant="outline" 
              className="rounded-full h-9 px-4" 
              onClick={handleExportPDF}
            >
              <Download className="w-4 h-4 mr-2" />
              Save as PDF
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Editor & Content to be exported */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* PDF Container Wrapper */}
          <div id="pdf-export-container" className="space-y-12 bg-background print:bg-white print:p-8">
            
            {/* Title Section */}
            <div className="group">
              <input
                type="text"
                value={localTitle}
                onChange={(e) => setLocalTitle(e.target.value)}
                onBlur={(e) => handleBlur('title', e.target.value)}
                placeholder="Untitled Masterpiece"
                className="w-full text-4xl sm:text-5xl md:text-6xl font-serif font-medium bg-transparent border-0 p-0 focus:ring-0 placeholder:text-muted-foreground/30 transition-all no-print"
              />
              <h1 className="hidden print-only text-5xl font-serif mb-8 text-black">{localTitle || "Untitled Masterpiece"}</h1>
            </div>

            {/* Ideas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 no-print">
              <AutosizeTextarea
                label="Birdeye View Plot"
                placeholder="What happens in the story? Outline the major beats..."
                minRows={5}
                value={localPlot}
                onChange={(e) => setLocalPlot(e.target.value)}
                onBlur={(e) => handleBlur('plot', e.target.value)}
                className="text-lg font-serif leading-relaxed"
              />
              
              <AutosizeTextarea
                label="Characters"
                placeholder="Who are they? What do they want? What stands in their way?"
                minRows={5}
                value={localCharacters}
                onChange={(e) => setLocalCharacters(e.target.value)}
                onBlur={(e) => handleBlur('characters', e.target.value)}
                className="text-lg font-serif leading-relaxed"
              />
              
              <AutosizeTextarea
                label="Styling & Tone"
                placeholder="Dark and gritty? Lighthearted comedy? Noir detective?"
                minRows={4}
                value={localStyling}
                onChange={(e) => setLocalStyling(e.target.value)}
                onBlur={(e) => handleBlur('styling', e.target.value)}
                className="text-lg font-serif leading-relaxed"
              />
              
              <AutosizeTextarea
                label="Research & Notes"
                placeholder="Historical facts, world-building rules, magic systems..."
                minRows={4}
                value={localResearch}
                onChange={(e) => setLocalResearch(e.target.value)}
                onBlur={(e) => handleBlur('research', e.target.value)}
                className="text-lg font-serif leading-relaxed"
              />
            </div>

            {/* Print-only layout for the notes */}
            <div className="hidden print-only space-y-8 text-black">
              {localPlot && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Plot</h3>
                  <p className="text-lg font-serif leading-relaxed whitespace-pre-wrap">{localPlot}</p>
                </div>
              )}
              {localCharacters && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Characters</h3>
                  <p className="text-lg font-serif leading-relaxed whitespace-pre-wrap">{localCharacters}</p>
                </div>
              )}
              {localStyling && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Styling & Tone</h3>
                  <p className="text-lg font-serif leading-relaxed whitespace-pre-wrap">{localStyling}</p>
                </div>
              )}
              {localResearch && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Research & Notes</h3>
                  <p className="text-lg font-serif leading-relaxed whitespace-pre-wrap">{localResearch}</p>
                </div>
              )}
              
              {book.generatedStory && (
                <div className="pt-8 border-t border-gray-200 mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 text-center">Generated Storyline</h3>
                  <div className="prose prose-lg prose-serif max-w-none text-black">
                    <p className="whitespace-pre-wrap leading-loose text-justify text-[1.1rem]">
                      {book.generatedStory}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Generated Story Display (Web View) */}
            {book.generatedStory && (
              <div className="mt-16 pt-16 border-t border-border/40 no-print animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-3xl font-serif">The Storyline</h2>
                  <div className="flex items-center gap-2 text-sm text-primary bg-primary/5 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Generated</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-border/60">
                  <div className="prose prose-lg prose-serif max-w-none">
                    <p className="whitespace-pre-wrap leading-loose text-foreground/90 text-[1.15rem]">
                      {book.generatedStory}
                    </p>
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </div>

        {/* Right Column: Generator Sidebar */}
        <div className="lg:col-span-4 no-print">
          <div className="sticky top-24">
            <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-lg shadow-black/5">
              <div className="mb-8">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mb-5 shadow-inner">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif mb-2">Magic Generator</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We'll weave your plot, characters, styling, and research into a cohesive storyline.
                </p>
              </div>

              <div className="space-y-8 mb-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold tracking-wide uppercase text-muted-foreground">
                      Word Count
                    </label>
                    <span className="font-mono bg-muted px-2 py-1 rounded text-sm font-medium">
                      ~{wordCount} words
                    </span>
                  </div>
                  <Slider 
                    value={wordCount}
                    onValueChange={setWordCount}
                    min={100}
                    max={5000}
                    step={100}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground/60 font-medium">
                    <span>100 (Brief)</span>
                    <span>5000 (Detailed)</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={generateStory.isPending}
                size="lg"
                className="w-full h-14 text-base rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Subtle gradient effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                
                {generateStory.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Cooking your story...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Now cook me a story
                  </>
                )}
              </Button>

              {(!localPlot || !localCharacters) && (
                <div className="mt-6 flex items-start gap-3 text-sm text-amber-600/80 bg-amber-50/50 p-4 rounded-xl border border-amber-100">
                  <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>Add some plot and character ideas first to get the best results from the generator.</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

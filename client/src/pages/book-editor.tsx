import { useState, useRef } from "react";
import { useRoute, Link } from "wouter";
import { useBook, useUpdateBook, useGenerateStory } from "@/hooks/use-books";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Sparkles, Download, Loader2, Plus, Trash2, HelpCircle, BookOpen, ChevronDown } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { api, buildUrl } from "@shared/routes";
import html2pdf from "html2pdf.js";
import { useToast } from "@/hooks/use-toast";

type Phase = "ingredients" | "cooking" | "preview" | "library";

const CATEGORIES = [
  { id: "plot", label: "📖 Birdeye View Plot" },
  { id: "characters", label: "🎭 Characters" },
  { id: "styling", label: "🎨 Styling" },
  { id: "research", label: "🔍 Research" },
  { id: "pacing", label: "⏱️ Pacing" },
  { id: "dialogue", label: "💬 Dialogue" },
  { id: "conflict", label: "⚔️ Conflict" },
  { id: "worldbuilding", label: "🌍 World-Building" },
  { id: "pointofview", label: "👁️ Point of View" },
  { id: "symbolism", label: "🔮 Symbolism" },
  { id: "theme", label: "💡 Theme" },
  { id: "sensorydetails", label: "👃 Sensory Details" },
  { id: "tension", label: "⚡ Tension & Stakes" },
  { id: "characterarc", label: "🌱 Character Arc" }
];

const STORY_INGREDIENTS = [
  {
    id: "pacing",
    title: "⏱️ Pacing",
    description: "Pacing is the art of controlling *time* — deciding what to linger on and what to rush past. A long, slow sentence does something different to a reader than a short one. A scene that stretches across three pages tells the reader: *this moment matters*. A scene compressed into a single line says: *we're moving, keep up*. In a short story, pacing is everything — because you have so little space. Learn to trust white space, the well-placed line break, the paragraph that ends before the reader expects it to. Pacing is how you make a reader lean forward."
  },
  {
    id: "dialogue",
    title: "💬 Dialogue",
    description: "Dialogue reveals character through speech patterns, vocabulary, and what remains unsaid. Great dialogue is never just exposition — it moves the story forward while showing relationships between characters. Listen to how real people speak: their rhythms, interruptions, repetitions. But written dialogue is *not* real speech — it's heightened, more purposeful. Every line should either reveal character, advance plot, or both. Silence and subtext matter as much as words spoken aloud."
  },
  {
    id: "conflict",
    title: "⚔️ Conflict",
    description: "Conflict is the engine of your story. It can be external (person vs. person, person vs. environment) or internal (person vs. self). The best stories layer conflicts — a character fighting against an antagonist while battling inner doubt creates depth. Your conflict must be clear, meaningful, and escalate as the story progresses. Without real stakes and struggle, readers disengage. Make your character work for every inch of progress."
  },
  {
    id: "worldbuilding",
    title: "🌍 World-Building",
    description: "World-building establishes the rules, geography, history, and culture of your story's setting — whether it's a realistic present-day town or an entirely invented realm. Readers need enough detail to feel immersed but not so much that it overwhelms narrative. Show the world through action and character experience rather than exposition. The best world-building feels inevitable, as if this place couldn't exist any other way. Details should serve the story, not distract from it."
  },
  {
    id: "pointofview",
    title: "👁️ Point of View",
    description: "Point of view is the lens through which readers experience your story. First person ('I') creates intimacy but limits what readers can know. Third person limited (following one character's thoughts) balances intimacy with flexibility. Third person omniscient (narrator knows everything) risks distance but allows broad perspective. Each choice shapes what information readers have and when they learn it. Choose deliberately — your POV determines tension, surprise, and connection."
  },
  {
    id: "symbolism",
    title: "🔮 Symbolism",
    description: "Symbols are objects, actions, or settings that carry meaning beyond their literal form. A rainstorm might represent emotional turmoil. A locked door might represent barriers to truth. Effective symbols work on multiple levels and resonate with the story's themes without feeling forced. Don't over-explain symbols — let readers discover them. The best symbolism operates subtly, felt rather than analyzed. It deepens meaning without drawing attention to itself."
  },
  {
    id: "theme",
    title: "💡 Theme",
    description: "Theme is what your story is *about* — the central idea or question you're exploring. It's not the plot (what happens) but the meaning beneath it. A story about a failed relationship might explore themes of loss, resilience, or the nature of connection. Strong themes emerge naturally from character and plot rather than being imposed from above. Avoid being preachy — let readers discover the theme through the story itself. The best themes are complex, allowing multiple interpretations."
  },
  {
    id: "sensorydetails",
    title: "👃 Sensory Details",
    description: "Sensory details — sight, sound, smell, taste, touch — bring a story alive. Rather than telling readers a character is nervous, show their clammy hands, racing heartbeat, the taste of copper in their mouth. Specific sensory details are more powerful than generic ones. 'The scent of burnt coffee and old paper filled the office' is stronger than 'the office smelled bad.' Sensory writing engages readers' bodies and emotions. It's the difference between reading about an experience and *feeling* it."
  },
  {
    id: "tension",
    title: "⚡ Tension & Stakes",
    description: "Tension keeps readers turning pages. It's the uncertainty of whether a character will achieve their goal, survive a threat, or overcome an obstacle. Stakes are what the character stands to lose — emotionally, physically, or spiritually. High stakes don't always mean life-and-death; emotional stakes can be just as powerful. Build tension through obstacles, delays, and reversals. Let readers worry about your characters. Make them care about the outcome, and tension becomes irresistible."
  },
  {
    id: "characterarc",
    title: "🌱 Character Arc",
    description: "A character arc is the transformation a character undergoes through the story. They begin with one worldview, face challenges that test their beliefs, and emerge changed. The most satisfying arcs feel earned — the character must *work* for their growth. Not every character needs a dramatic arc, but your protagonist usually does. The change should be internal (how they see themselves or the world) and/or external (their circumstances or status). Arcs show why the journey matters."
  }
];

export default function BookEditor() {
  const [, params] = useRoute("/books/:id");
  const bookId = parseInt(params?.id || "0");
  const { toast } = useToast();
  
  const { data: book, isLoading } = useBook(bookId);
  const updateBook = useUpdateBook();
  const generateStory = useGenerateStory();
  
  const [currentPhase, setCurrentPhase] = useState<Phase>("ingredients");
  const [localTitle, setLocalTitle] = useState("");
  const [newIdea, setNewIdea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("plot");
  const [wordCount, setWordCount] = useState([500]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);
  const [infoPopup, setInfoPopup] = useState<{ title: string; description: string } | null>(null);
  const [draftStory, setDraftStory] = useState("");
  const [savedStories, setSavedStories] = useState<Array<{ id: number; content: string; createdAt: string }>>([]);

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
      await queryClient.invalidateQueries({ queryKey: [api.books.get.path, bookId] });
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
      await queryClient.invalidateQueries({ queryKey: [api.books.get.path, bookId] });
    } catch (e) {
      toast({ title: "Failed to delete idea", variant: "destructive" });
    }
  };

  const handleGenerate = () => {
    generateStory.mutate({ id: bookId, wordCount: wordCount[0] }, {
      onSuccess: (updatedBook) => {
        setDraftStory(updatedBook.generatedStory);
        setCurrentPhase("preview");
      }
    });
  };

  const handleSaveDraft = async () => {
    try {
      await updateBook.mutateAsync({ id: bookId, generatedStory: draftStory });
      if (draftStory && !savedStories.some(s => s.content === draftStory)) {
        setSavedStories([...savedStories, { id: Date.now(), content: draftStory, createdAt: new Date().toISOString() }]);
      }
      toast({ title: "Story saved as first draft" });
    } catch (e) {
      toast({ title: "Failed to save draft", variant: "destructive" });
    }
  };

  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).length;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b">
        <div className="h-16 flex items-center justify-between px-8">
          <Link href="/dashboard" className="flex items-center text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Link>
          
          <div className="flex items-center gap-2 bg-muted/30 p-1 rounded-full">
            <button
              onClick={() => setCurrentPhase("ingredients")}
              className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm ${
                currentPhase === "ingredients"
                  ? "bg-foreground text-background shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ingredients
            </button>
            <button
              onClick={() => setCurrentPhase("cooking")}
              className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm ${
                currentPhase === "cooking"
                  ? "bg-foreground text-background shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Cooking
            </button>
            <button
              onClick={() => setCurrentPhase("preview")}
              disabled={!book.generatedStory && !draftStory}
              className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                currentPhase === "preview"
                  ? "bg-foreground text-background shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setCurrentPhase("library")}
              disabled={!book.generatedStory && draftStory === ""}
              className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                currentPhase === "library"
                  ? "bg-foreground text-background shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Library
            </button>
          </div>
          
          <Button variant="outline" onClick={handleExportPDF} size="sm"><Download className="mr-2 h-4 w-4" /> PDF</Button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-8 pt-10">
        {/* Phase 1: Ingredients */}
        {currentPhase === "ingredients" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-serif">Story Ingredients Guide</h2>
            </div>
            <p className="text-muted-foreground mb-8">Learn about the 10 essential ingredients of great storytelling. Click the "!" to read more about each.</p>
            <Button 
              onClick={() => setCurrentPhase("cooking")}
              className="w-full h-12 text-lg rounded-2xl"
            >
              Let's start cooking!
            </Button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {STORY_INGREDIENTS.map((ingredient) => (
                <div
                  key={ingredient.id}
                  className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold">{ingredient.title}</h3>
                    <button
                      onClick={() => setExpandedIngredient(expandedIngredient === ingredient.id ? null : ingredient.id)}
                      className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      ℹ️
                    </button>
                  </div>
                  {expandedIngredient === ingredient.id && (
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {ingredient.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Phase 2: Cooking */}
        {currentPhase === "cooking" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-muted/30 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Add New Idea</h3>
              <p className="text-sm text-muted-foreground">Don't forget to label your idea — using the drop down <span className="italic">[below]</span> — pre Submit.</p>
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
                const ingredient = STORY_INGREDIENTS.find(i => i.id === cat.id);
                return (
                  <AccordionItem key={cat.id} value={cat.id} className="border rounded-2xl px-6 bg-card shadow-sm">
                    <AccordionPrimitive.Header className="flex items-center">
                      <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-6 hover:no-underline transition-all [&[data-state=open]>svg]:rotate-180">
                        <span className="text-xl font-serif">{cat.label} <span className="text-muted-foreground ml-2">({ideas.length})</span></span>
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground" />
                      </AccordionPrimitive.Trigger>
                      {ingredient && (
                        <button
                          onClick={() => setInfoPopup({ title: ingredient.title, description: ingredient.description })}
                          className="ml-3 flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                          ℹ️
                        </button>
                      )}
                    </AccordionPrimitive.Header>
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

            <div className="bg-muted/30 rounded-2xl p-6 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Word Count</label>
                  <span className="font-mono text-sm">{wordCount}</span>
                </div>
                <Slider value={wordCount} onValueChange={setWordCount} min={100} max={5000} step={100} />
              </div>
              <Button onClick={handleGenerate} disabled={generateStory.isPending} className="w-full h-12 text-lg rounded-2xl">
                {generateStory.isPending ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />} 
                Generate Story
              </Button>
            </div>
          </div>
        )}

        {/* Phase 3: Preview */}
        {currentPhase === "preview" && (
          <div id="pdf-export-container" className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif mb-4">Your AI Draft</h2>
              <Textarea 
                value={draftStory || book.generatedStory}
                onChange={(e) => setDraftStory(e.target.value)}
                className="w-full min-h-[400px] text-lg font-serif leading-relaxed p-6 rounded-2xl border"
              />
            </div>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                onClick={() => setCurrentPhase("cooking")} 
                className="flex-1 rounded-2xl h-12"
              >
                ← Back to Cooking
              </Button>
              <Button 
                onClick={handleSaveDraft} 
                disabled={updateBook.isPending}
                className="flex-1 rounded-2xl h-12 text-lg"
              >
                {updateBook.isPending ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                Save as First Draft
              </Button>
            </div>
          </div>
        )}

        {/* Phase 4: Library */}
        {currentPhase === "library" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif mb-2">📚 Your Story Library</h2>
              <p className="text-muted-foreground mb-8">All your saved story drafts</p>
            </div>

            {book.generatedStory ? (
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-serif font-semibold mb-2">First Draft</h3>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                          📅 {formatDate(book.createdAt)}
                        </span>
                        <span className="flex items-center gap-2">
                          📝 {getWordCount(book.generatedStory)} words
                        </span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setCurrentPhase("preview")}
                      className="rounded-full"
                    >
                      Edit
                    </Button>
                  </div>
                  <div className="prose prose-sm max-w-none bg-muted/30 rounded-xl p-6 max-h-96 overflow-y-auto">
                    <p className="whitespace-pre-wrap text-foreground leading-relaxed">{book.generatedStory}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-32 bg-muted/30 rounded-3xl border border-dashed border-border/60">
                <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-10 h-10 text-primary/40" />
                </div>
                <h3 className="text-2xl font-serif text-muted-foreground mb-2">No stories yet</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-8">
                  Generate your first story in the Cooking phase to see it here.
                </p>
                <Button onClick={() => setCurrentPhase("cooking")} variant="outline" className="rounded-full">
                  Start Cooking
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {infoPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" onClick={() => setInfoPopup(null)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative bg-card rounded-2xl p-8 max-w-lg w-full shadow-2xl border border-border/50 animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setInfoPopup(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
            <h2 className="text-2xl font-serif font-semibold mb-4">{infoPopup.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{infoPopup.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

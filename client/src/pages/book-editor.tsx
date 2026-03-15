import { useState, useRef } from "react";
import { useRoute, Link } from "wouter";
import { useBook, useUpdateBook, useGenerateStory } from "@/hooks/use-books";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Sparkles, Download, Loader2, Plus, Trash2, BookOpen, ChevronDown, ChevronLeft, ChevronRight, Flame, Pencil, Check } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { api } from "@shared/routes";
import html2pdf from "html2pdf.js";
import { useToast } from "@/hooks/use-toast";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/contexts/language-context";

type Phase = "ingredients" | "cooking" | "preview" | "flavours" | "library";

const CATEGORY_IDS = [
  "plot", "characters", "styling", "research",
  "pacing", "dialogue", "conflict", "worldbuilding",
  "pointofview", "symbolism", "theme", "sensorydetails",
  "tension", "characterarc"
] as const;

type CategoryId = typeof CATEGORY_IDS[number];

const PAGE_SIZE = 5;

function PillPager({
  items,
  selectedId,
  onSelect,
  pillBg = "bg-background",
}: {
  items: { id: string; title: string }[];
  selectedId: string;
  onSelect: (id: string) => void;
  pillBg?: string;
}) {
  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const [page, setPage] = useState(() =>
    Math.floor(Math.max(0, items.findIndex(i => i.id === selectedId)) / PAGE_SIZE)
  );
  const visible = items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setPage(p => Math.max(0, p - 1))}
        disabled={page === 0}
        className="flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all disabled:opacity-30 hover:border-foreground/40 hover:shadow-sm"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div className="flex gap-2 flex-1 min-w-0">
        {visible.map(item => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`flex-1 min-w-0 truncate px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                isSelected
                  ? "bg-foreground text-background border-foreground shadow-md"
                  : `${pillBg} text-foreground border-border hover:border-foreground/40 hover:shadow-sm`
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
        disabled={page >= totalPages - 1}
        className="flex-shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all disabled:opacity-30 hover:border-foreground/40 hover:shadow-sm"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function BookEditor() {
  const [, params] = useRoute("/books/:id");
  const bookId = parseInt(params?.id || "0");
  const { toast } = useToast();
  const { t } = useLanguage();

  const { data: book, isLoading } = useBook(bookId);
  const updateBook = useUpdateBook();
  const generateStory = useGenerateStory();

  const initialPhase = (new URLSearchParams(window.location.search).get("phase") as Phase) || "ingredients";
  const [currentPhase, setCurrentPhase] = useState<Phase>(initialPhase);
  const [localTitle, setLocalTitle] = useState("");
  const [newIdea, setNewIdea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("plot");
  const [wordCount, setWordCount] = useState([500]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<string>("plot");
  const [infoPopup, setInfoPopup] = useState<{ title: string; description: string } | null>(null);
  const [draftStory, setDraftStory] = useState("");
  const [savedStories, setSavedStories] = useState<Array<{ id: number; content: string; createdAt: string }>>([]);
  const [toneValue, setToneValue] = useState([50]);
  const [paceValue, setPaceValue] = useState([50]);
  const [endingValue, setEndingValue] = useState([50]);
  const [editingStoryTitle, setEditingStoryTitle] = useState(false);
  const [localStoryTitle, setLocalStoryTitle] = useState("");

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
      toast({ title: t.ideaAdded });
    } catch (e) {
      toast({ title: t.failedAddIdea, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteIdea = async (ideaId: number) => {
    try {
      await apiRequest("DELETE", `/api/ideas/${ideaId}`);
      await queryClient.invalidateQueries({ queryKey: [api.books.get.path, bookId] });
    } catch (e) {
      toast({ title: t.failedDeleteIdea, variant: "destructive" });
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

  const handleGenerateWithFlavours = () => {
    const tone = toneValue[0];
    const pace = paceValue[0];
    const ending = endingValue[0];
    const toneDesc = tone < 33 ? "sad and emotional" : tone > 66 ? "funny and lighthearted" : "balanced in tone";
    const paceDesc = pace < 33 ? "slow-paced with a leisurely plot" : pace > 66 ? "fast-paced and action-driven" : "moderate pacing";
    const endingDesc = ending < 33 ? "with an open ending that leaves things unresolved" : ending > 66 ? "with a big surprising twist at the end" : "with a satisfying resolution";
    const flavourPrompt = `Please rewrite this story to be ${toneDesc}, ${paceDesc}, and ${endingDesc}.`;
    generateStory.mutate({ id: bookId, wordCount: wordCount[0], extraInstructions: flavourPrompt }, {
      onSuccess: (updatedBook) => {
        setDraftStory(updatedBook.generatedStory);
        setCurrentPhase("flavours");
      }
    });
  };

  const handleSaveDraft = async () => {
    try {
      await updateBook.mutateAsync({ id: bookId, generatedStory: draftStory });
      if (draftStory && !savedStories.some(s => s.content === draftStory)) {
        setSavedStories([...savedStories, { id: Date.now(), content: draftStory, createdAt: new Date().toISOString() }]);
      }
      toast({ title: t.storySaved });
    } catch (e) {
      toast({ title: t.failedSave, variant: "destructive" });
    }
  };

  const getWordCount = (text: string) => text.trim().split(/\s+/).length;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  const handleExportPDF = () => {
    const element = document.getElementById("pdf-export-container");
    if (!element) return;
    html2pdf().from(element).save(`${book?.title || 'book'}.pdf`);
  };

  if (isLoading || !book) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  const ideasByCategory = (category: string) => book.ideas?.filter((i: any) => i.category === category) || [];

  const categories = CATEGORY_IDS.map(id => ({
    id,
    label: t.categories[id as CategoryId]
  }));

  return (
    <div className="min-h-screen bg-background pb-32">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b">
        <div className="h-16 flex items-center justify-between px-8">
          <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
            <ArrowLeft className="me-2 h-4 w-4" /> {t.back}
          </Link>

          <div className="flex items-center gap-2 bg-muted/30 p-1 rounded-full">
            {(["ingredients", "cooking", "preview", "flavours", "library"] as Phase[]).map((phase) => {
              const hasDraft = !!(book.generatedStory || draftStory);
              const isDisabled =
                phase === "library" ? !book.generatedStory :
                (phase === "preview" || phase === "flavours") ? !hasDraft :
                false;
              const isFlavours = phase === "flavours";
              const isActive = currentPhase === phase;
              return (
                <button
                  key={phase}
                  onClick={() => { if (!isDisabled) setCurrentPhase(phase); }}
                  disabled={isDisabled}
                  className={`px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 ${
                    isFlavours
                      ? isActive
                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105"
                        : "text-orange-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                      : isActive
                        ? "bg-foreground text-background shadow-lg scale-105"
                        : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isFlavours && <Flame className="w-3.5 h-3.5" />}
                  {t[phase]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button variant="outline" onClick={handleExportPDF} size="sm">
              <Download className="me-2 h-4 w-4" /> PDF
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-8 pt-10">
        {/* Phase 1: Ingredients */}
        {currentPhase === "ingredients" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-serif">{t.ingredientsGuideTitle}</h2>
            </div>
            <p className="text-muted-foreground mb-8">{t.ingredientsGuideSubtitle}</p>
            <Button
              onClick={() => setCurrentPhase("cooking")}
              className="w-full h-12 text-lg rounded-2xl"
            >
              {t.letsStartCooking}
            </Button>

            <div className="mt-8 space-y-6">
              <PillPager
                items={t.ingredients_data}
                selectedId={selectedIngredient}
                onSelect={setSelectedIngredient}
                pillBg="bg-card"
              />

              {(() => {
                const active = t.ingredients_data.find(i => i.id === selectedIngredient);
                return active ? (
                  <div className="bg-muted/40 rounded-2xl p-6 border border-border/50 animate-in fade-in duration-200">
                    <h3 className="text-lg font-semibold mb-3">{active.title}</h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{active.description}</p>
                  </div>
                ) : null;
              })()}
            </div>
          </div>
        )}

        {/* Phase 2: Cooking */}
        {currentPhase === "cooking" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-muted/30 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t.addNewIdea}</h3>
              <p className="text-sm text-muted-foreground">{t.addNewIdeaHint}</p>
              <div className="flex flex-col gap-4">
                {/* Mobile: dropdown */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as CategoryId)}
                  className="md:hidden w-full px-4 py-2.5 rounded-full border border-border bg-background text-foreground text-sm font-medium appearance-none"
                >
                  {t.ingredients_data.map((ingredient) => (
                    <option key={ingredient.id} value={ingredient.id}>
                      {ingredient.title}
                    </option>
                  ))}
                </select>
                {/* Desktop: paginated pills */}
                <div className="hidden md:block">
                  <PillPager
                    items={t.ingredients_data}
                    selectedId={selectedCategory}
                    onSelect={(id) => setSelectedCategory(id as CategoryId)}
                  />
                </div>
                <Textarea
                  placeholder={t.ingredients_data.find(i => i.id === selectedCategory)?.example || t.typeIdeaPlaceholder}
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  className="bg-white min-h-[240px] text-lg"
                />
                <Button onClick={handleAddIdea} disabled={isSubmitting || !newIdea.trim()} className="w-full">
                  {isSubmitting ? <Loader2 className="animate-spin me-2" /> : <Plus className="me-2" />} {t.submitIdea}
                </Button>
              </div>
            </div>

            <Accordion type="multiple" className="w-full space-y-4">
              {categories.map(cat => {
                const ideas = ideasByCategory(cat.id);
                const ingredient = t.ingredients_data.find(i => i.id === cat.id);
                return (
                  <AccordionItem key={cat.id} value={cat.id} className="border rounded-2xl px-6 bg-card shadow-sm">
                    <AccordionPrimitive.Header className="flex items-center">
                      <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-6 hover:no-underline transition-all [&[data-state=open]>svg]:rotate-180">
                        <span className="text-xl font-serif">{cat.label} <span className="text-muted-foreground ms-2">({ideas.length})</span></span>
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground" />
                      </AccordionPrimitive.Trigger>
                      {ingredient && (
                        <button
                          onClick={() => setInfoPopup({ title: ingredient.title, description: ingredient.description })}
                          className="ms-3 flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                          ℹ️
                        </button>
                      )}
                    </AccordionPrimitive.Header>
                    <AccordionContent className="pb-6 space-y-4">
                      {ideas.length === 0 ? (
                        <p className="text-muted-foreground italic">{t.noIdeasYet}</p>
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
                  <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t.wordCountLabel}</label>
                  <span className="font-mono text-sm">{wordCount}</span>
                </div>
                <Slider value={wordCount} onValueChange={setWordCount} min={100} max={5000} step={100} />
              </div>
              <Button onClick={handleGenerate} disabled={generateStory.isPending} className="w-full h-12 text-lg rounded-2xl">
                {generateStory.isPending ? <Loader2 className="animate-spin me-2" /> : <Sparkles className="me-2" />}
                {t.generateStory}
              </Button>
            </div>
          </div>
        )}

        {/* Phase 3: Preview */}
        {currentPhase === "preview" && (
          <div id="pdf-export-container" className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif mb-4">{t.yourAIDraft}</h2>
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
                {t.backToCooking}
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentPhase("flavours")}
                className="flex-1 rounded-2xl h-12"
              >
                <Flame className="me-2 w-4 h-4" />
                {t.wantToAddFlavor}
              </Button>
              <Button
                onClick={handleSaveDraft}
                disabled={updateBook.isPending}
                className="flex-1 rounded-2xl h-12 text-lg"
              >
                {updateBook.isPending ? <Loader2 className="animate-spin me-2" /> : <Sparkles className="me-2" />}
                {t.saveAsFirstDraft}
              </Button>
            </div>
          </div>
        )}

        {/* Phase 4: Flavours */}
        {currentPhase === "flavours" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif mb-2">{t.addFlavoursTitle}</h2>
              <p className="text-muted-foreground mb-6">{t.addFlavoursSubtitle}</p>
            </div>

            {!(book.generatedStory || draftStory) ? (
              <div className="text-center py-24 bg-muted/30 rounded-3xl border border-dashed border-border/60">
                <p className="text-muted-foreground mb-6">{t.flavoursNoDraft}</p>
                <Button onClick={() => setCurrentPhase("cooking")} variant="outline" className="rounded-full">
                  {t.flavoursGoToCooking}
                </Button>
              </div>
            ) : (
              <>
                <div className="bg-muted/30 rounded-2xl p-6 border border-border/50 max-h-64 overflow-y-auto">
                  <p className="whitespace-pre-wrap font-serif leading-relaxed text-sm">
                    {draftStory || book.generatedStory}
                  </p>
                </div>

                <div className="space-y-8 bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                  {/* Tone slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t.toneLabel}</span>
                    </div>
                    <Slider
                      value={toneValue}
                      onValueChange={setToneValue}
                      min={0} max={100} step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{t.toneSad}</span>
                      <span>{t.toneFunny}</span>
                    </div>
                  </div>

                  {/* Pace slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t.paceLabel}</span>
                    </div>
                    <Slider
                      value={paceValue}
                      onValueChange={setPaceValue}
                      min={0} max={100} step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{t.paceSlower}</span>
                      <span>{t.paceFaster}</span>
                    </div>
                  </div>

                  {/* Ending slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t.endingLabel}</span>
                    </div>
                    <Slider
                      value={endingValue}
                      onValueChange={setEndingValue}
                      min={0} max={100} step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{t.endingOpen}</span>
                      <span>{t.endingSurprise}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={handleGenerateWithFlavours}
                    disabled={generateStory.isPending}
                    className="flex-1 rounded-2xl h-12 text-lg"
                  >
                    {generateStory.isPending ? <Loader2 className="animate-spin me-2" /> : <Sparkles className="me-2" />}
                    {t.regenerateWithFlavours}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={async () => { await handleSaveDraft(); setCurrentPhase("library"); }}
                    disabled={updateBook.isPending}
                    className="flex-1 rounded-2xl h-12 text-lg"
                  >
                    {updateBook.isPending ? <Loader2 className="animate-spin me-2" /> : <BookOpen className="me-2 w-5 h-5" />}
                    {t.saveToLibrary}
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Phase 5: Library */}
        {currentPhase === "library" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif mb-2">{t.yourStoryLibrary}</h2>
              <p className="text-muted-foreground mb-8">{t.allSavedDrafts}</p>
            </div>

            {book.generatedStory ? (
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      {editingStoryTitle ? (
                        <div className="flex items-center gap-2 mb-2">
                          <input
                            autoFocus
                            value={localStoryTitle}
                            onChange={e => setLocalStoryTitle(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === "Enter") {
                                updateBook.mutate({ id: bookId, storyTitle: localStoryTitle });
                                setEditingStoryTitle(false);
                              }
                              if (e.key === "Escape") setEditingStoryTitle(false);
                            }}
                            onBlur={() => {
                              updateBook.mutate({ id: bookId, storyTitle: localStoryTitle });
                              setEditingStoryTitle(false);
                            }}
                            className="text-2xl font-semibold bg-transparent border-b-2 border-primary outline-none w-full"
                          />
                          <button onClick={() => { updateBook.mutate({ id: bookId, storyTitle: localStoryTitle }); setEditingStoryTitle(false); }}>
                            <Check className="w-5 h-5 text-primary" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-2xl font-semibold">{book.storyTitle || t.firstDraft}</h3>
                          <button
                            onClick={() => { setLocalStoryTitle(book.storyTitle || ""); setEditingStoryTitle(true); }}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">📅 {formatDate(book.createdAt)}</span>
                        <span className="flex items-center gap-2">📝 {getWordCount(book.generatedStory)} {t.wordCount.toLowerCase()}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPhase("preview")}
                      className="rounded-full"
                    >
                      {t.edit}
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
                <h3 className="text-2xl font-serif text-muted-foreground mb-2">{t.noStoriesLibrary}</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-8">{t.noStoriesLibraryDesc}</p>
                <Button onClick={() => setCurrentPhase("cooking")} variant="outline" className="rounded-full">
                  {t.startCooking}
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
              className="absolute top-4 end-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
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

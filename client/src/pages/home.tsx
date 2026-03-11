import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, BookOpen, Zap, Brain, Lightbulb, ArrowRight, ChevronDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCreateBook } from "@/hooks/use-books";

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const createBook = useCreateBook();
  const [, setLocation] = useLocation();

  const handleStartWriting = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      {
        onSuccess: (newBook) => {
          setLocation(`/books/${newBook.id}`);
        },
      }
    );
  };

  const faqs = [
    {
      id: "1",
      question: "What is Story Weaver?",
      answer: "Story Weaver is an AI-powered writing assistant that helps you organize your story ideas and weave them into a cohesive narrative. Instead of managing scattered notes, you gather ideas across different story ingredients (plot, characters, dialogue, world-building, etc.), and AI creates a draft narrative that brings everything together."
    },
    {
      id: "2",
      question: "How does the 3-phase workflow work?",
      answer: "Step 1 (Ingredients): Learn about 10 essential story elements. Step 2 (Cooking): Add your ideas to each ingredient category. Step 3 (Preview): Review the AI-generated draft, edit it, and save as your first draft. You can jump between phases anytime to refine your story."
    },
    {
      id: "3",
      question: "Can I edit the AI-generated story?",
      answer: "Absolutely! The AI draft is just a starting point. In the Preview phase, you can rewrite any part of the story. Make it yours before saving."
    },
    {
      id: "4",
      question: "What story ingredients are included?",
      answer: "Story Weaver guides you through 10 essential ingredients: Pacing, Dialogue, Conflict, World-Building, Point of View, Symbolism, Theme, Sensory Details, Tension & Stakes, and Character Arc. Each has detailed explanations to help you craft richer stories."
    },
    {
      id: "5",
      question: "Can I generate multiple drafts?",
      answer: "Yes! After saving your first draft, you can return to the Cooking phase, add more ideas, adjust the word count, and generate a new draft. You can create as many versions as you want."
    },
    {
      id: "6",
      question: "How do I export my story?",
      answer: "Story Weaver lets you save your finalized draft as a PDF. You can do this from the Preview phase or your dashboard."
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-serif font-semibold">Story Weaver</span>
          </div>
          <Link href="/dashboard">
            <Button variant="default" className="rounded-full">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Writing Assistant</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-serif font-bold tracking-tight leading-tight">
            Weave Your Story
            <br />
            <span className="text-primary">Into Existence</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Gather your scattered ideas across plot, characters, dialogue, and more. Let AI intelligently weave them into a compelling narrative that brings your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button 
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              size="lg" 
              className="rounded-full text-lg px-8"
            >
              {createBook.isPending ? <Loader2 className="animate-spin mr-2 w-5 h-5" /> : <ArrowRight className="w-5 h-5 ml-2" />}
              Start Writing
            </Button>
            <Button 
              onClick={() => document.getElementById("faq-section")?.scrollIntoView({ behavior: "smooth" })}
              variant="outline" 
              size="lg" 
              className="rounded-full text-lg px-8"
            >
              Learn More <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Why Story Weaver?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to transform ideas into polished drafts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Learn Story Craft</h3>
              <p className="text-muted-foreground leading-relaxed">
                Explore 10 essential story ingredients with detailed explanations. Understand pacing, dialogue, conflict, symbolism, and more.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Organize Ideas</h3>
              <p className="text-muted-foreground leading-relaxed">
                Capture every idea across categories. No more scattered notes. Everything stays organized in one place.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Generate Instantly</h3>
              <p className="text-muted-foreground leading-relaxed">
                AI weaves all your ideas into a cohesive first draft. Edit, refine, and make it yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Phase Workflow Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple phases to transform ideas into a finished draft
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phase 1 */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8 border border-primary/20 shadow-sm">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-lg mb-4">
                  1
                </div>
                <h3 className="text-2xl font-serif font-semibold mb-3">📚 Ingredients</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Explore 10 story ingredients with detailed guides. Learn about pacing, dialogue, conflict, and more to understand story craft.
                </p>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="relative">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center font-semibold text-lg mb-4">
                  2
                </div>
                <h3 className="text-2xl font-serif font-semibold mb-3">🍳 Cooking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Add your ideas to each ingredient category. Organize thoughts on plot, characters, dialogue, and everything else. Then generate your story.
                </p>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="relative">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center font-semibold text-lg mb-4">
                  3
                </div>
                <h3 className="text-2xl font-serif font-semibold mb-3">👀 Preview</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Review the AI draft. Edit and refine it to match your vision. Save as your first draft and export as PDF.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Jump between phases anytime. Generate multiple drafts. Your creative control, AI assistance.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-section" className="py-20 px-6 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about Story Weaver
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem 
                key={faq.id} 
                value={faq.id}
                className="border rounded-2xl px-6 bg-card shadow-sm"
              >
                <AccordionTrigger className="hover:no-underline py-6 text-lg font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-3xl p-12 border border-primary/20 text-center space-y-8">
            <h2 className="text-4xl font-serif font-bold">Ready to Weave Your Story?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start with the 3-phase workflow. Gather ideas, let AI weave them together, and refine your masterpiece.
            </p>
            <Button 
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              size="lg" 
              className="rounded-full text-lg px-8"
            >
              {createBook.isPending ? <Loader2 className="animate-spin mr-2 w-5 h-5" /> : <ArrowRight className="w-5 h-5 ml-2" />}
              Get Started Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>Story Weaver — AI-powered writing for the modern author</p>
        </div>
      </footer>
    </div>
  );
}

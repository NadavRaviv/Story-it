import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Globe, Share2, BookOpen, PenTool, Eye, Layout, FileText, Sparkles, Feather } from "lucide-react";

export function WarmLiterarySalon() {
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2C28] font-serif selection:bg-[#D4A373] selection:text-white">
      {/* 1. Nav */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled ? "bg-[#FDFBF7]/90 backdrop-blur-md border-[#EAE0D5] py-4" : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Feather className={`w-6 h-6 ${isScrolled ? "text-[#D4A373]" : "text-[#D4A373]"}`} />
            <span className={`font-['Playfair_Display'] text-2xl font-bold tracking-tight ${isScrolled ? "text-[#2B2C28]" : "text-white"}`}>
              Story It
            </span>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <button className={`flex items-center gap-2 text-sm transition-colors ${isScrolled ? "text-[#2B2C28] hover:text-[#D4A373]" : "text-white/80 hover:text-white"}`}>
              <Globe className="w-4 h-4" />
              <span className="hidden md:inline">EN</span>
            </button>
            <button className={`transition-colors ${isScrolled ? "text-[#2B2C28] hover:text-[#D4A373]" : "text-white/80 hover:text-white"}`}>
              <Share2 className="w-4 h-4" />
            </button>
            <Button className="bg-[#D4A373] hover:bg-[#BC8A5F] text-white rounded-none border border-[#BC8A5F] px-6 py-2 h-auto font-['Playfair_Display'] text-lg transition-all duration-300">
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      {/* 2. Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/warm-literary-hero.png" 
            alt="Writer's desk with candlelight" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/90 via-[#1A1512]/70 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col md:w-2/3 lg:w-1/2">
          <div className="inline-flex items-center gap-2 text-[#D4A373] mb-6 tracking-widest text-sm uppercase">
            <span className="w-8 h-[1px] bg-[#D4A373]"></span>
            The Writer's Sanctuary
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold text-[#FDFBF7] leading-[1.1] mb-6">
            Where your scattered thoughts become <span className="text-[#D4A373] italic">masterpieces.</span>
          </h1>
          <p className="text-xl text-[#EAE0D5] mb-10 leading-relaxed font-light">
            An AI-powered atelier for storytellers. Organize your inspiration, weave complex narratives, and bring your world to life with profound clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-[#D4A373] hover:bg-[#BC8A5F] text-white rounded-none text-lg px-8 py-6 font-['Playfair_Display'] border border-[#D4A373] transition-all">
              Start Writing
            </Button>
            <Button variant="outline" className="bg-transparent text-white border-[#EAE0D5] hover:bg-[#EAE0D5]/10 rounded-none text-lg px-8 py-6 font-['Playfair_Display'] transition-all">
              Explore Ingredients
            </Button>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#2B2C28] mb-4">The Alchemy of Writing</h2>
            <p className="text-lg text-[#5A5A55] max-w-2xl mx-auto italic">A methodical approach to boundless creativity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: "Ingredients", desc: "Gather your raw materials—characters, lore, and fragments.", step: "I" },
              { icon: PenTool, title: "Cooking", desc: "Let AI simmer your concepts into structured outlines.", step: "II" },
              { icon: Eye, title: "Preview", desc: "Examine the drafted tapestry before finalizing.", step: "III" },
              { icon: Layout, title: "Flavours", desc: "Refine tone, pacing, and prose to match your voice.", step: "IV" }
            ].map((item, i) => (
              <div key={i} className="relative group p-8 border border-[#EAE0D5] bg-[#FDFBF7] hover:border-[#D4A373] transition-colors duration-500 flex flex-col items-center text-center">
                <span className="absolute -top-4 bg-[#F8F5EE] px-4 font-['Playfair_Display'] text-2xl text-[#D4A373] italic">{item.step}</span>
                <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#EAE0D5] flex items-center justify-center mb-6 group-hover:bg-[#D4A373] group-hover:text-white transition-colors duration-500">
                  <item.icon className="w-6 h-6 text-[#2B2C28] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2B2C28] mb-3">{item.title}</h3>
                <p className="text-[#5A5A55] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
            <div className="md:w-1/2">
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#2B2C28] leading-tight mb-4">
                Tools worthy of your <br/>finest work.
              </h2>
            </div>
            <div className="md:w-1/2">
              <p className="text-lg text-[#5A5A55] leading-relaxed border-l-2 border-[#D4A373] pl-6">
                We believe software for writers should feel as intimate as a leather-bound journal, while possessing the intelligence to unravel writer's block.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Sparkles, title: "Intelligent Generation", desc: "Our AI acts as your dedicated editor and sounding board, suggesting narrative paths without commandeering your voice." },
              { icon: Layout, title: "14 Curated Categories", desc: "From character psychologies to world-building mythos, organize every facet of your universe meticulously." },
              { icon: FileText, title: "Pristine PDF Export", desc: "When the draft is ready, export to beautifully typeset manuscripts ready for publishers or beta readers." },
              { icon: Globe, title: "Multilingual Canvas", desc: "Write in your native tongue. Our system understands and assists in over 30 languages flawlessly." }
            ].map((feature, i) => (
              <div key={i} className="flex gap-6 p-8 bg-[#F8F5EE] border border-[#EAE0D5]">
                <div className="flex-shrink-0 mt-1">
                  <feature.icon className="w-8 h-8 text-[#D4A373]" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2B2C28] mb-3">{feature.title}</h3>
                  <p className="text-[#5A5A55] leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-24 bg-[#1A1512] text-[#FDFBF7]">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#FDFBF7] mb-4">Curiosities & Inquiries</h2>
            <p className="text-lg text-[#AFAAA3] italic">Answers for the discerning author.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "Will the AI write the story for me?", a: "No. Story It is designed as an exoskeleton for your imagination, not a ghostwriter. It helps structure, suggest, and organize, but the soul of the prose remains entirely yours." },
              { q: "Can I export my work easily?", a: "Indeed. You can export your entire project or specific chapters to cleanly formatted PDFs, Word documents, or plain text at any moment." },
              { q: "Is my intellectual property secure?", a: "Absolutely. Your words belong to you. We do not use your private manuscripts to train public AI models." },
              { q: "How do the 14 ingredient categories work?", a: "They act as specialized filing cabinets for your world—separate spaces for character arcs, settings, magical rules, plot points, and more, all cross-referenced automatically." },
              { q: "Does it support languages other than English?", a: "Yes, the interface and the AI assistant are fully fluent in over 30 languages, accommodating writers globally." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b-[#332E2B]">
                <AccordionTrigger className="font-['Playfair_Display'] text-xl hover:text-[#D4A373] text-left py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#AFAAA3] text-lg leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 6. Footer CTA */}
      <section className="py-32 bg-[#D4A373] text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold text-[#1A1512] mb-8 leading-tight">
            The blank page awaits.<br/>Let us fill it together.
          </h2>
          <Button className="bg-[#1A1512] hover:bg-[#2B2C28] text-[#FDFBF7] rounded-none text-xl px-10 py-8 font-['Playfair_Display'] transition-all">
            Begin Your Masterpiece
          </Button>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-[#1A1512] border-t border-[#332E2B] py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center items-center gap-2 mb-6">
            <Feather className="w-5 h-5 text-[#D4A373]" />
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-tight text-[#FDFBF7]">
              Story It
            </span>
          </div>
          <p className="text-[#AFAAA3] text-sm font-light">
            &copy; {new Date().getFullYear()} Story It. Crafted with reverence for the written word.
          </p>
        </div>
      </footer>
    </div>
  );
}

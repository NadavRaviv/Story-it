import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, BookOpen, Zap, Brain, Lightbulb, ArrowRight, Loader2, Flame, Share2, Mail, Link2, Check, SlidersHorizontal, Moon } from "lucide-react";
import { SiWhatsapp, SiX, SiFacebook, SiBluesky } from "react-icons/si";
import logoSrc from "@assets/Story_it_logo_corner_1773503454084.jpg";
import { useState, useRef, useEffect } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCreateBook } from "@/hooks/use-books";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/contexts/language-context";

export default function Home() {
  const { t } = useLanguage();
  const createBook = useCreateBook();
  const [, setLocation] = useLocation();

  const handleStartWriting = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      {
        onSuccess: (newBook) => {
          setLocation(`/books/${newBook.id}?phase=cooking`);
        },
      }
    );
  };

  const handleLearnMore = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      {
        onSuccess: (newBook) => {
          setLocation(`/books/${newBook.id}?phase=ingredients`);
        },
      }
    );
  };

  const handleAddFlavor = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      {
        onSuccess: (newBook) => {
          setLocation(`/books/${newBook.id}?phase=flavours`);
        },
      }
    );
  };

  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShowShare(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const siteUrl = "https://story-it.app";
  const shareText = encodeURIComponent("Check out Story It — an AI-powered story writing tool!");
  const shareUrl = encodeURIComponent(siteUrl);

  const shareOptions = [
    {
      label: "WhatsApp",
      icon: <SiWhatsapp className="w-4 h-4" />,
      color: "text-[#25D366]",
      href: `https://wa.me/?text=${shareText}%20${shareUrl}`,
    },
    {
      label: "Email",
      icon: <Mail className="w-4 h-4" />,
      color: "text-muted-foreground",
      href: `mailto:?subject=Check out Story It&body=${shareText}%20${siteUrl}`,
    },
    {
      label: "X",
      icon: <SiX className="w-4 h-4" />,
      color: "text-foreground",
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`,
    },
    {
      label: "Facebook",
      icon: <SiFacebook className="w-4 h-4" />,
      color: "text-[#1877F2]",
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    },
    {
      label: "Bluesky",
      icon: <SiBluesky className="w-4 h-4" />,
      color: "text-[#0085FF]",
      href: `https://bsky.app/intent/compose?text=${shareText}%20${siteUrl}`,
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(siteUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between pt-4 pb-2">
          <div className="flex items-center gap-2">
            <img src={logoSrc} alt="Story It logo" className="h-[108px] w-[108px] object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            {/* Share */}
            <div ref={shareRef} className="relative">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2"
                onClick={() => setShowShare(v => !v)}
              >
                <Share2 className="w-4 h-4" />
                {t.shareButton}
              </Button>
              {showShare && (
                <div className="absolute end-0 top-full mt-2 w-52 bg-card border border-border rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  {shareOptions.map(opt => (
                    <a
                      key={opt.label}
                      href={opt.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowShare(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-muted/60 transition-colors text-sm font-medium"
                    >
                      <span className={opt.color}>{opt.icon}</span>
                      {opt.label}
                    </a>
                  ))}
                  <button
                    onClick={handleCopy}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/60 transition-colors text-sm font-medium border-t border-border"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link2 className="w-4 h-4 text-muted-foreground" />}
                    {copied ? "Copied!" : "Copy URL"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-[140px] pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">{t.heroBadge}</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-serif font-bold tracking-tight leading-tight">
            {t.heroTitle1}
            <br />
            <span className="text-primary">{t.heroTitle2}</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              size="lg"
              className="rounded-full text-lg px-8"
            >
              {createBook.isPending ? <Loader2 className="animate-spin me-2 w-5 h-5" /> : <ArrowRight className="w-5 h-5 ms-2" />}
              {t.startWriting}
            </Button>
            <Button
              onClick={handleLearnMore}
              disabled={createBook.isPending}
              variant="outline"
              size="lg"
              className="rounded-full text-lg px-8 bg-white text-foreground border-white hover:bg-white/90 hover:text-foreground"
            >
              <Lightbulb className="w-5 h-5 me-2" />
              {t.learnMore}
            </Button>
          </div>

          <div className="flex justify-center pt-2">
            <Button
              onClick={() => setLocation("/kids")}
              variant="outline"
              size="lg"
              className="rounded-full text-base px-10 gap-3 border-2 bg-transparent"
              style={{ borderColor: "#ffd54f", color: "#b8860b" }}
              data-testid="button-kids-mode"
            >
              <Moon className="w-5 h-5" style={{ color: "#ffd54f" }} />
              🌙 Let your kid craft a bedtime story tonight
            </Button>
          </div>
        </div>
      </section>

      {/* 4-Step Workflow Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">{t.howTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.howSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <div className="relative flex">
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8 border border-primary/20 shadow-sm flex-1">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-lg mb-4">1</div>
                <h3 className="text-2xl font-serif font-semibold mb-3">{t.phase1Title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.phase1Desc}</p>
              </div>
            </div>
            <div className="relative flex">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow flex-1">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center font-semibold text-lg mb-4">2</div>
                <h3 className="text-2xl font-serif font-semibold mb-3">{t.phase2Title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.phase2Desc}</p>
              </div>
            </div>
            <div className="relative flex">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow flex-1">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center font-semibold text-lg mb-4">3</div>
                <h3 className="text-2xl font-serif font-semibold mb-3">{t.phase3Title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.phase3Desc}</p>
              </div>
            </div>
            <div className="relative flex">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow flex-1">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center font-semibold text-lg mb-4">4</div>
                <h3 className="text-2xl font-serif font-semibold mb-3">{t.phase4Title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.phase4Desc}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">{t.howFooter}</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">{t.whyTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.whySubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">{t.benefit1Title}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.benefit1Desc}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">{t.benefit2Title}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.benefit2Desc}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">{t.benefit3Title}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.benefit3Desc}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">{t.benefit4Title}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.benefit4Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-section" className="py-20 px-6 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">{t.faqTitle}</h2>
            <p className="text-lg text-muted-foreground">{t.faqSubtitle}</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {t.faqs.map((faq) => (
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
            <h2 className="text-4xl font-serif font-bold">{t.ctaTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.ctaSubtitle}</p>
            <Button
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              size="lg"
              className="rounded-full text-lg px-8"
            >
              {createBook.isPending ? <Loader2 className="animate-spin me-2 w-5 h-5" /> : <ArrowRight className="w-5 h-5 ms-2" />}
              {t.getStartedNow}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-4 px-6">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <img src={logoSrc} alt="Story It logo" className="h-60 w-60 object-contain mx-auto mb-1" />
          <p className="font-bold">{t.appTagline}</p>
          <p className="mt-2 text-sm"><a href="https://www.link-big.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">{t.footerCredit}</a></p>
        </div>
      </footer>
    </div>
  );
}

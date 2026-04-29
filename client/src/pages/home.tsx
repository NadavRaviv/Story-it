import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Loader2, Share2, Mail, Link2, Check, Wand2, FileDown, Languages } from "lucide-react";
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
      { onSuccess: (newBook) => setLocation(`/books/${newBook.id}?phase=cooking`) }
    );
  };

  const handleLearnMore = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      { onSuccess: (newBook) => setLocation(`/books/${newBook.id}?phase=ingredients`) }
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
    { label: "WhatsApp", icon: <SiWhatsapp className="w-4 h-4" />, color: "text-[#25D366]", href: `https://wa.me/?text=${shareText}%20${shareUrl}` },
    { label: "Email", icon: <Mail className="w-4 h-4" />, color: "text-muted-foreground", href: `mailto:?subject=Check out Story It&body=${shareText}%20${siteUrl}` },
    { label: "X", icon: <SiX className="w-4 h-4" />, color: "text-foreground", href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}` },
    { label: "Facebook", icon: <SiFacebook className="w-4 h-4" />, color: "text-[#1877F2]", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
    { label: "Bluesky", icon: <SiBluesky className="w-4 h-4" />, color: "text-[#0085FF]", href: `https://bsky.app/intent/compose?text=${shareText}%20${siteUrl}` },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(siteUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const steps = [
    { num: "1", title: t.phase1Title, desc: t.phase1Desc, color: "from-lime-400 to-lime-500", shadow: "shadow-lime-500/20" },
    { num: "2", title: t.phase2Title, desc: t.phase2Desc, color: "from-teal-400 to-teal-500", shadow: "shadow-teal-500/20" },
    { num: "3", title: t.phase3Title, desc: t.phase3Desc, color: "from-purple-400 to-purple-500", shadow: "shadow-purple-500/20" },
    { num: "4", title: t.phase4Title, desc: t.phase4Desc, color: "from-orange-400 to-orange-500", shadow: "shadow-orange-500/20" },
  ];

  const benefits = [
    { icon: <Wand2 className="w-8 h-8 text-lime-400" />, title: t.benefit1Title, desc: t.benefit1Desc },
    { icon: <div className="text-2xl font-black text-teal-400">14</div>, title: t.benefit2Title, desc: t.benefit2Desc },
    { icon: <FileDown className="w-8 h-8 text-purple-400" />, title: t.benefit3Title, desc: t.benefit3Desc },
    { icon: <Languages className="w-8 h-8 text-orange-400" />, title: t.benefit4Title, desc: t.benefit4Desc },
  ];

  return (
    <div className="min-h-screen bg-[#fafaf9] font-['Plus_Jakarta_Sans'] text-slate-800 selection:bg-lime-300 overflow-x-hidden">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#fafaf9]/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src={logoSrc} alt="Story It logo" className="h-14 w-14 object-contain" />
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <div ref={shareRef} className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full hover:bg-slate-100 font-bold text-slate-600 gap-2"
                  onClick={() => setShowShare(v => !v)}
                  data-testid="button-share"
                >
                  <Share2 className="w-4 h-4" />
                  {t.shareButton}
                </Button>
                {showShare && (
                  <div className="absolute end-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                    {shareOptions.map(opt => (
                      <a
                        key={opt.label}
                        href={opt.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setShowShare(false)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700"
                      >
                        <span className={opt.color}>{opt.icon}</span>
                        {opt.label}
                      </a>
                    ))}
                    <button
                      onClick={handleCopy}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-sm font-medium border-t border-slate-200 text-slate-700"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link2 className="w-4 h-4 text-slate-400" />}
                      {copied ? "Copied!" : "Copy URL"}
                    </button>
                  </div>
                )}
              </div>
              <Button
                onClick={handleStartWriting}
                disabled={createBook.isPending}
                className="rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold px-5 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 hidden sm:flex"
                size="sm"
                data-testid="button-nav-start"
              >
                {createBook.isPending ? <Loader2 className="animate-spin w-4 h-4" /> : t.startWriting}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Animated gradient blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-lime-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 text-sm font-bold text-teal-600 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>{t.heroBadge}</span>
          </div>

          <h1
            className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1] animate-fade-in-up"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", animationDelay: "0.1s" }}
          >
            {t.heroTitle1}
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-purple-500 to-teal-500">
              {t.heroTitle2}
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              className="h-14 px-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-lg font-bold shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto border-0"
              data-testid="button-start-writing"
            >
              {createBook.isPending ? <Loader2 className="animate-spin me-2 w-5 h-5" /> : null}
              {t.startWriting}
            </Button>
            <Button
              onClick={handleLearnMore}
              disabled={createBook.isPending}
              variant="outline"
              className="h-14 px-10 rounded-full border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-lg font-bold shadow-sm transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto group"
              data-testid="button-explore-ingredients"
            >
              {t.learnMore}
              <ArrowRight className="w-5 h-5 ms-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="flex justify-center mt-5 animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
            <Button
              onClick={() => setLocation("/kids")}
              className="rounded-full text-base px-10 gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 border-0 shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              data-testid="button-kids-mode"
            >
              <span>🌙</span>
              {t.kidsButton}
            </Button>
          </div>

          <div className="mt-16 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-teal-900/20 border-8 border-white bg-white relative">
              <img
                src="/images/playful-hero.png"
                alt="Story It — storytelling illustration"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-lime-100 via-teal-50 to-purple-100"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2
              className="text-4xl md:text-6xl font-extrabold mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t.howTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">{t.howSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-0 right-0 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-lime-400 via-teal-400 to-purple-400 opacity-20"></div>
            </div>

            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ${step.shadow} transform transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {step.num}
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 w-full transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                  <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{step.title}</h3>
                  <p className="text-slate-600 font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-500 font-medium">{t.howFooter}</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-20 md:w-2/3">
            <h2
              className="text-4xl md:text-6xl font-extrabold mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t.whyTitle}
            </h2>
            <p className="text-xl text-slate-300 font-medium">{t.whySubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((feature, i) => (
              <div key={i} className="p-10 rounded-[2rem] border border-slate-700/50 hover:border-slate-600 transition-colors bg-slate-800/50 flex flex-col items-start group">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{feature.title}</h3>
                <p className="text-slate-400 font-medium text-lg leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-section" className="py-32 bg-[#fafaf9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t.faqTitle}
            </h2>
            <p className="text-slate-500 font-medium">{t.faqSubtitle}</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {t.faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-white border border-slate-200 rounded-2xl px-6 data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger
                  className="text-xl font-bold hover:no-underline py-6 text-left hover:text-teal-600 data-[state=open]:text-teal-600"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-lg text-slate-600 font-medium pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-lime-300 via-teal-400 to-purple-500 rounded-[3rem] p-12 md:p-24 text-center text-white relative shadow-2xl shadow-teal-500/20">
          <div className="relative z-10">
            <h2
              className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t.ctaTitle}
            </h2>
            <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto opacity-90">
              {t.ctaSubtitle}
            </p>
            <Button
              onClick={handleStartWriting}
              disabled={createBook.isPending}
              className="h-16 px-12 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0"
              data-testid="button-cta-start"
            >
              {createBook.isPending ? <Loader2 className="animate-spin me-2 w-5 h-5" /> : null}
              {t.getStartedNow}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={logoSrc} alt="Story It logo" className="h-14 w-14 object-contain" />
            <span className="text-xl font-extrabold text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Story It
            </span>
          </div>
          <div className="text-slate-500 font-medium text-center">
            <p className="font-bold text-slate-700 mb-1">{t.appTagline}</p>
            <p className="text-sm">© {new Date().getFullYear()} Story It.{" "}
              <a href="https://www.link-big.com" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 transition-colors">
                {t.footerCredit}
              </a>
            </p>
          </div>
          <div className="flex gap-6 font-bold text-slate-600">
            <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noopener noreferrer" className="hover:text-teal-600 transition-colors">Twitter</a>
            <a href="#faq-section" className="hover:text-teal-600 transition-colors">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

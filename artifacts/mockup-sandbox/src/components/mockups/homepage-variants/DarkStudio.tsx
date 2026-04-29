import React, { useState } from 'react';
import { ChevronDown, Globe, Share, Sparkles, BookOpen, Wand2, FileText, Languages, ChevronRight, PenTool } from 'lucide-react';

export function DarkStudio() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-200 font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0d0f14]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-white font-['Syne'] tracking-tight">Story It</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">EN</span>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Share className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-md hover:bg-gray-200 transition-colors">
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/dark-studio-hero.png" 
            alt="Cinematic Writer Workspace" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-[#0d0f14]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f14] via-transparent to-[#0d0f14]" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Story It v2.0 is live
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white font-['Syne'] leading-tight tracking-tight mb-6">
            Where ambitious <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-teal-400">stories are born.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            The AI-powered creative workspace that transforms scattered ideas into structured, compelling narratives. Built for serious storytellers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] flex items-center justify-center gap-2">
              Start Writing <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              Explore Ingredients
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#0a0c10]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-['Syne'] mb-4">The Creative Process</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">A structured workflow designed to get you from blank page to fully realized concept in record time.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Ingredients', desc: 'Select from 14 distinct categories of story elements to form your base.', icon: <BookOpen className="w-6 h-6 text-indigo-400" /> },
              { num: '02', title: 'Cooking', desc: 'Our AI engine weaves your ingredients together into cohesive narrative threads.', icon: <Wand2 className="w-6 h-6 text-teal-400" /> },
              { num: '03', title: 'Preview', desc: 'Review, tweak, and refine the generated storylines until they resonate.', icon: <FileText className="w-6 h-6 text-indigo-400" /> },
              { num: '04', title: 'Flavours', desc: 'Add stylistic tones and export your polished concept in multiple formats.', icon: <Sparkles className="w-6 h-6 text-teal-400" /> }
            ].map((step, i) => (
              <div key={i} className="relative p-6 rounded-2xl bg-[#13161c] border border-white/5 hover:border-indigo-500/30 transition-colors group">
                <div className="text-5xl font-bold text-white/5 font-['Syne'] absolute top-4 right-6 group-hover:text-white/10 transition-colors">{step.num}</div>
                <div className="w-12 h-12 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white font-['Syne'] mb-6 max-w-2xl">
              Everything you need to <span className="text-teal-400">build better worlds.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1a1d24] to-[#0d0f14] border border-white/10 hover:border-indigo-500/50 transition-all">
              <div className="w-14 h-14 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30">
                <Wand2 className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-['Syne']">Advanced AI Generation</h3>
              <p className="text-gray-400 leading-relaxed">
                Stop staring at a blank page. Our bespoke AI models understand narrative structure, character arcs, and world-building mechanics to provide suggestions that actually make sense.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1a1d24] to-[#0d0f14] border border-white/10 hover:border-teal-500/50 transition-all">
              <div className="w-14 h-14 rounded-full bg-teal-500/20 flex items-center justify-center mb-6 border border-teal-500/30">
                <BookOpen className="w-7 h-7 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-['Syne']">14 Ingredient Categories</h3>
              <p className="text-gray-400 leading-relaxed">
                From core conflicts and character flaws to unique magic systems and setting details. Mix and match from an exhaustive library of narrative building blocks.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1a1d24] to-[#0d0f14] border border-white/10 hover:border-indigo-500/50 transition-all">
              <div className="w-14 h-14 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30">
                <FileText className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-['Syne']">Professional PDF Export</h3>
              <p className="text-gray-400 leading-relaxed">
                Generate beautiful, pitch-ready pitch decks and story bibles instantly. Impress agents, editors, or your DnD group with perfectly formatted documentation.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1a1d24] to-[#0d0f14] border border-white/10 hover:border-teal-500/50 transition-all">
              <div className="w-14 h-14 rounded-full bg-teal-500/20 flex items-center justify-center mb-6 border border-teal-500/30">
                <Languages className="w-7 h-7 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-['Syne']">Multilingual Support</h3>
              <p className="text-gray-400 leading-relaxed">
                Stories transcend borders. Write, generate, and export in over 30 languages without losing the nuance of your creative voice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-[#0a0c10] border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-['Syne'] mb-4">Common Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "Is the AI trained on copyrighted material?", a: "We use strictly licensed and public domain datasets to train our models, ensuring your generated ideas remain legally distinct and safe to use." },
              { q: "Can I collaborate with a co-writer?", a: "Yes. Our Pro tier includes real-time collaboration features, allowing multiple users to edit the same workspace simultaneously." },
              { q: "Do I own the rights to the generated stories?", a: "Absolutely. You retain 100% of the rights to anything you create using Story It. We claim no ownership over your intellectual property." },
              { q: "What formats can I export to?", a: "Currently we support PDF, Markdown, and direct export to Notion. Word and Final Draft formats are coming soon." },
              { q: "Is there a free trial?", a: "Yes, every new account comes with 14 days of full access to all features, no credit card required." }
            ].map((faq, i) => (
              <div key={i} className="border border-white/10 rounded-xl bg-[#13161c] overflow-hidden">
                <button 
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => toggleFaq(i)}
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-[#0d0f14]/80 to-[#0d0f14]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white font-['Syne'] mb-6">
            Ready to write your masterpiece?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of writers who are already using Story It to streamline their creative process and finish their drafts faster.
          </p>
          <button className="px-10 py-5 bg-indigo-600 text-white text-lg font-bold rounded-lg hover:bg-indigo-500 transition-all shadow-[0_0_30px_rgba(99,102,241,0.5)] flex items-center justify-center gap-3 mx-auto">
            <PenTool className="w-5 h-5" /> Start Your Free Trial
          </button>
          <p className="mt-6 text-sm text-gray-500">14-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 text-center text-sm text-gray-500 bg-[#0a0c10]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="font-bold text-gray-300 font-['Syne']">Story It</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Story It Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Globe, Share2, Sparkles, Wand2, FileDown, Languages, ArrowRight, ChevronDown } from "lucide-react";

export function PlayfulCreative() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fafaf9] font-['Plus_Jakarta_Sans'] text-slate-800 selection:bg-lime-300 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#fafaf9]/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lime-400 via-teal-400 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-500/20 group-hover:rotate-12 transition-transform duration-300">
                S
              </div>
              <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-purple-600">
                Story It
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <Button variant="ghost" size="sm" className="rounded-full hover:bg-slate-100 font-bold text-slate-600">
                <Globe className="w-4 h-4 mr-2" />
                EN
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full hover:bg-slate-100 font-bold text-slate-600">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button className="rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold px-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Abstract decorative blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-lime-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 text-sm font-bold text-teal-600 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>The most fun way to organize your stories</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Turn tiny sparks into<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-purple-500 to-teal-500">
              epic adventures.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Mix ingredients, cook up ideas, and let AI help you flavor your next masterpiece. Writing has never been this playful.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button className="h-16 px-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-lg font-bold shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
              Start Writing — It's Free
            </Button>
            <Button variant="outline" className="h-16 px-10 rounded-full border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-lg font-bold shadow-sm transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto group">
              Explore Ingredients
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="mt-20 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-teal-900/20 border-8 border-white bg-white relative">
              <img 
                src="/__mockup/images/playful-hero.png" 
                alt="Storytelling Illustration" 
                className="w-full h-full object-cover object-center"
              />
              {/* Fallback gradient if image doesn't load immediately */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-lime-100 via-teal-50 to-purple-100"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">The Recipe for Success</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">Follow our simple 4-step workflow to bake your perfect story.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-2 bg-slate-100 -translate-y-1/2 rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-lime-400 via-teal-400 to-purple-400 opacity-20"></div>
            </div>

            {[
              { num: "1", title: "Ingredients", desc: "Pick your characters, setting, and plot twists.", color: "from-lime-400 to-lime-500", shadow: "shadow-lime-500/20" },
              { num: "2", title: "Cooking", desc: "Mix them together in our magical editor.", color: "from-teal-400 to-teal-500", shadow: "shadow-teal-500/20" },
              { num: "3", title: "Preview", desc: "See your story come to life instantly.", color: "from-purple-400 to-purple-500", shadow: "shadow-purple-500/20" },
              { num: "4", title: "Flavours", desc: "Add AI sprinkles to spice things up.", color: "from-orange-400 to-orange-500", shadow: "shadow-orange-500/20" },
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl ${step.shadow} transform transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                  {step.num}
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 w-full transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-600 font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-20 md:w-2/3">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">Superpowers for your imagination.</h2>
            <p className="text-xl text-slate-300 font-medium">Everything you need to build compelling narratives, packed into one joyful interface.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: <Wand2 className="w-8 h-8 text-lime-400" />, title: "AI Generation", desc: "Stuck? Let our friendly AI suggest the next plot point or describe that alien landscape.", bg: "bg-slate-800/50" },
              { icon: <div className="text-2xl font-black text-teal-400">14</div>, title: "Ingredient Categories", desc: "From 'Cheesy Romance' to 'Sci-Fi Dystopia', we've got the building blocks you need.", bg: "bg-slate-800/50" },
              { icon: <FileDown className="w-8 h-8 text-purple-400" />, title: "Beautiful PDF Export", desc: "Turn your messy notes into a beautifully formatted document with one click.", bg: "bg-slate-800/50" },
              { icon: <Languages className="w-8 h-8 text-orange-400" />, title: "Multilingual Magic", desc: "Write in your native tongue, or have AI translate your ideas seamlessly.", bg: "bg-slate-800/50" }
            ].map((feature, i) => (
              <div key={i} className={`p-10 rounded-[2rem] border border-slate-700/50 hover:border-slate-600 transition-colors backdrop-blur-sm ${feature.bg} flex flex-col items-start group`}>
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 font-medium text-lg leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-[#fafaf9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Curious Minds Ask...</h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "Is Story It really free?", a: "Yep! The basic ingredients are free forever. If you want to use the advanced AI cooking tools, we have a super affordable premium plan." },
              { q: "Do I own the stories I create?", a: "100%. It's your brain juice, we just provide the blender. You retain full copyright to everything you make." },
              { q: "Can I collaborate with my friends?", a: "Not just yet, but multiplayer co-op writing is bubbling in our development cauldron right now!" },
              { q: "What devices does it work on?", a: "Anything with a modern web browser. Phone, tablet, smart fridge... if it has internet, you can write on it." },
              { q: "How smart is the AI?", a: "Smart enough to help you out of a writer's block, but not smart enough to take over the world (we think)." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-slate-200 rounded-2xl px-6 data-[state=open]:shadow-md transition-all">
                <AccordionTrigger className="text-xl font-bold hover:no-underline py-6 text-left hover:text-teal-600 data-[state=open]:text-teal-600">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-lg text-slate-600 font-medium pb-6 leading-relaxed">
                  {faq.a}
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
            <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">Ready to play?</h2>
            <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto opacity-90">
              Join thousands of writers who have rediscovered the joy of storytelling.
            </p>
            <Button className="h-20 px-12 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              Start Writing Now
            </Button>
            <p className="mt-6 text-sm font-bold opacity-75">No credit card required. Free forever plan available.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lime-400 via-teal-400 to-purple-500 flex items-center justify-center text-white font-bold shadow-sm">
              S
            </div>
            <span className="text-xl font-extrabold text-slate-800">Story It</span>
          </div>
          
          <div className="text-slate-500 font-medium">
            © {new Date().getFullYear()} Story It. Crafted with ✨ for storytellers.
          </div>
          
          <div className="flex gap-6 font-bold text-slate-600">
            <a href="#" className="hover:text-teal-600 transition-colors">Twitter</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Discord</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

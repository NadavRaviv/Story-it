import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Sparkles, Loader2, Volume2, VolumeX, RotateCcw, Moon, Star } from "lucide-react";

type Phase = "form" | "generating" | "story";

const STARS = [
  { top: "8%", left: "5%", size: "text-xl", delay: "0s" },
  { top: "12%", left: "18%", size: "text-sm", delay: "0.4s" },
  { top: "5%", left: "35%", size: "text-2xl", delay: "0.8s" },
  { top: "15%", left: "52%", size: "text-xs", delay: "0.2s" },
  { top: "7%", left: "70%", size: "text-xl", delay: "1s" },
  { top: "18%", left: "85%", size: "text-sm", delay: "0.6s" },
  { top: "3%", left: "92%", size: "text-lg", delay: "0.3s" },
  { top: "25%", left: "2%", size: "text-xs", delay: "0.9s" },
  { top: "32%", left: "95%", size: "text-xl", delay: "0.5s" },
  { top: "45%", left: "8%", size: "text-sm", delay: "1.2s" },
  { top: "55%", left: "92%", size: "text-lg", delay: "0.7s" },
  { top: "70%", left: "3%", size: "text-xs", delay: "0.1s" },
  { top: "75%", left: "90%", size: "text-sm", delay: "1.1s" },
  { top: "88%", left: "15%", size: "text-xl", delay: "0.4s" },
  { top: "92%", left: "80%", size: "text-xs", delay: "0.8s" },
];

function StarField() {
  return (
    <>
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`absolute select-none pointer-events-none ${s.size} animate-pulse`}
          style={{ top: s.top, left: s.left, animationDelay: s.delay, animationDuration: "3s" }}
        >
          ⭐
        </span>
      ))}
    </>
  );
}

export default function KidsPage() {
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState<Phase>("form");
  const [hero, setHero] = useState("");
  const [setting, setSetting] = useState("");
  const [adventure, setAdventure] = useState("");
  const [magicalFriend, setMagicalFriend] = useState("");
  const [story, setStory] = useState("");
  const [error, setError] = useState("");

  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerate = async () => {
    if (!hero.trim() || !setting.trim() || !adventure.trim()) return;
    setPhase("generating");
    setError("");
    try {
      const res = await fetch("/api/kids/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hero, setting, adventure, magicalFriend }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setStory(data.story);
      setAudioUrl(null);
      setPhase("story");
    } catch {
      setError("Oops! Something went wrong. Try again!");
      setPhase("form");
    }
  };

  const handleReadAloud = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    if (audioUrl) {
      audioRef.current?.play();
      setIsPlaying(true);
      return;
    }
    setIsLoadingAudio(true);
    try {
      const res = await fetch("/api/kids/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: story }),
      });
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => setIsPlaying(false);
      audio.play();
      setIsPlaying(true);
    } catch {
      setError("Could not load audio. Please try again.");
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handleReset = () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    setAudioUrl(null);
    setIsPlaying(false);
    setStory("");
    setHero("");
    setSetting("");
    setAdventure("");
    setMagicalFriend("");
    setPhase("form");
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #070b2e 0%, #0d1854 40%, #1a0a3b 100%)" }}
    >
      <StarField />

      {/* Glowing moon */}
      <div className="absolute top-8 right-12 w-20 h-20 rounded-full opacity-80 pointer-events-none"
        style={{ background: "radial-gradient(circle, #fff9c4 0%, #ffd54f 40%, transparent 70%)", filter: "blur(2px)" }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="text-amber-300 hover:text-amber-200 hover:bg-white/10 gap-2 rounded-full"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <div className="flex items-center gap-2">
          <Moon className="w-5 h-5 text-amber-300" />
          <span className="text-amber-300 font-bold text-sm tracking-widest uppercase">Bedtime Story Maker</span>
          <Star className="w-5 h-5 text-amber-300" />
        </div>
      </nav>

      <div className="relative z-10 max-w-2xl mx-auto px-6 pb-20">

        {/* Header */}
        <div className="text-center mb-10 space-y-3">
          <div className="text-6xl mb-2">🌙</div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: "#ffd54f", textShadow: "0 0 30px rgba(255,213,79,0.5)" }}>
            Every night you read a bedtime story.
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#81d4fa", textShadow: "0 0 20px rgba(129,212,250,0.4)" }}>
            Tonight, you <span style={{ color: "#a5d6a7" }}>create</span> one! ✨
          </h2>
          <p className="text-slate-300 text-lg mt-2">
            Answer 3 fun questions and AI will craft your very own bedtime story!
          </p>
        </div>

        {/* FORM PHASE */}
        {phase === "form" && (
          <div className="space-y-5">
            <div
              className="rounded-3xl p-6 space-y-5 border"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,213,79,0.3)" }}
            >
              {/* Hero */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 font-bold text-lg" style={{ color: "#ffd54f" }}>
                  🦸 Who is your hero?
                </label>
                <p className="text-slate-400 text-sm">e.g. "A brave little rabbit named Luna"</p>
                <Textarea
                  value={hero}
                  onChange={e => setHero(e.target.value)}
                  placeholder="Describe your hero..."
                  className="rounded-2xl border-0 text-white text-base resize-none min-h-[80px]"
                  style={{ background: "rgba(255,255,255,0.08)", color: "white" }}
                  data-testid="input-hero"
                />
              </div>

              {/* Setting */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 font-bold text-lg" style={{ color: "#81d4fa" }}>
                  🏰 Where does the story happen?
                </label>
                <p className="text-slate-400 text-sm">e.g. "A magical forest where the trees can talk"</p>
                <Textarea
                  value={setting}
                  onChange={e => setSetting(e.target.value)}
                  placeholder="Describe the magical place..."
                  className="rounded-2xl border-0 text-white text-base resize-none min-h-[80px]"
                  style={{ background: "rgba(255,255,255,0.08)", color: "white" }}
                  data-testid="input-setting"
                />
              </div>

              {/* Adventure */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 font-bold text-lg" style={{ color: "#a5d6a7" }}>
                  ⚡ What is the adventure?
                </label>
                <p className="text-slate-400 text-sm">e.g. "Luna must find the missing rainbow before sunrise"</p>
                <Textarea
                  value={adventure}
                  onChange={e => setAdventure(e.target.value)}
                  placeholder="What happens in the story?"
                  className="rounded-2xl border-0 text-white text-base resize-none min-h-[80px]"
                  style={{ background: "rgba(255,255,255,0.08)", color: "white" }}
                  data-testid="input-adventure"
                />
              </div>

              {/* Magical friend (optional) */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 font-bold text-lg" style={{ color: "#ce93d8" }}>
                  ✨ A magical friend? <span className="text-slate-400 text-sm font-normal">(optional)</span>
                </label>
                <p className="text-slate-400 text-sm">e.g. "A wise old owl named Oliver"</p>
                <Textarea
                  value={magicalFriend}
                  onChange={e => setMagicalFriend(e.target.value)}
                  placeholder="Any special creature or friend?"
                  className="rounded-2xl border-0 text-white text-base resize-none min-h-[60px]"
                  style={{ background: "rgba(255,255,255,0.08)", color: "white" }}
                  data-testid="input-magical-friend"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-center font-medium">{error}</p>
            )}

            <Button
              onClick={handleGenerate}
              disabled={!hero.trim() || !setting.trim() || !adventure.trim()}
              className="w-full h-16 text-xl font-bold rounded-2xl border-0 gap-3 transition-all"
              style={{ background: "linear-gradient(135deg, #ffd54f, #ffb300)", color: "#1a1200" }}
              data-testid="button-generate-story"
            >
              <Sparkles className="w-6 h-6" />
              Create My Bedtime Story! 🌙
            </Button>

            <p className="text-center text-slate-400 text-sm">
              📖 The story will be about 200 words — perfect for bedtime!
            </p>
          </div>
        )}

        {/* GENERATING PHASE */}
        {phase === "generating" && (
          <div className="text-center space-y-8 py-16">
            <div className="text-8xl animate-bounce">🌟</div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold" style={{ color: "#ffd54f" }}>
                The magic is happening...
              </h3>
              <p className="text-slate-300 text-lg">AI is weaving your bedtime story! ✨</p>
            </div>
            <div className="flex justify-center">
              <Loader2 className="w-10 h-10 animate-spin" style={{ color: "#81d4fa" }} />
            </div>
            <div className="flex justify-center gap-3 text-3xl">
              {["🌙", "⭐", "🌟", "✨", "💫"].map((e, i) => (
                <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>{e}</span>
              ))}
            </div>
          </div>
        )}

        {/* STORY PHASE */}
        {phase === "story" && (
          <div className="space-y-6">
            <div
              className="rounded-3xl p-8 border"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(129,212,250,0.3)" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">📖</span>
                <h3 className="text-2xl font-bold" style={{ color: "#ffd54f" }}>Your Bedtime Story</h3>
              </div>
              <p
                className="leading-relaxed text-lg whitespace-pre-wrap"
                style={{ color: "#e8f4f8", lineHeight: "1.9" }}
                data-testid="text-story"
              >
                {story}
              </p>
            </div>

            {error && (
              <p className="text-red-400 text-center font-medium">{error}</p>
            )}

            {/* Audio button */}
            <Button
              onClick={handleReadAloud}
              disabled={isLoadingAudio}
              className="w-full h-16 text-xl font-bold rounded-2xl border-0 gap-3 transition-all"
              style={{
                background: isPlaying
                  ? "linear-gradient(135deg, #ef9a9a, #e57373)"
                  : "linear-gradient(135deg, #a5d6a7, #4caf50)",
                color: "#0a1a0a",
              }}
              data-testid="button-read-aloud"
            >
              {isLoadingAudio ? (
                <><Loader2 className="w-6 h-6 animate-spin" /> Preparing audio...</>
              ) : isPlaying ? (
                <><VolumeX className="w-6 h-6" /> Stop Reading</>
              ) : (
                <><Volume2 className="w-6 h-6" /> {audioUrl ? "Play Again" : "Read Aloud to Me"} 🎵</>
              )}
            </Button>

            <p className="text-center text-slate-400 text-sm">
              🎙️ AI will read your story in a calm, soothing bedtime voice
            </p>

            {/* Create new story */}
            <Button
              onClick={handleReset}
              variant="ghost"
              className="w-full h-12 rounded-2xl gap-2 font-semibold"
              style={{ color: "#ffd54f", borderColor: "rgba(255,213,79,0.3)", border: "1px solid" }}
              data-testid="button-new-story"
            >
              <RotateCcw className="w-4 h-4" />
              Create a New Story
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

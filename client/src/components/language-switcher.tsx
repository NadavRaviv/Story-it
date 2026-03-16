import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { Language } from "@/lib/i18n";
import { useState, useRef, useEffect } from "react";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const langs: { code: Language; label: string }[] = [
    { code: "en", label: "English" },
    { code: "he", label: "עברית" },
    { code: "fr", label: "Français" },
  ];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/60 bg-background/60 hover:bg-muted/60 transition-colors text-sm text-muted-foreground hover:text-foreground"
        aria-label={t.language}
      >
        <Globe className="w-4 h-4" />
        <span className="font-medium">{language === "en" ? "EN" : language === "he" ? "HE" : "FR"}</span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 end-0 w-36 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50">
          {langs.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLanguage(l.code); setOpen(false); }}
              className={`w-full text-start px-4 py-2.5 text-sm transition-colors hover:bg-muted/60 ${
                language === l.code ? "font-semibold text-primary bg-primary/5" : "text-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

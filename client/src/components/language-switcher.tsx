import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { Language } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  const langs: { code: Language; label: string }[] = [
    { code: "en", label: "English" },
    { code: "he", label: "עברית" },
  ];

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/60 bg-background/60 hover:bg-muted/60 transition-colors text-sm text-muted-foreground hover:text-foreground"
        aria-label={t.language}
      >
        <Globe className="w-4 h-4" />
        <span className="font-medium">{language === "en" ? "EN" : "HE"}</span>
      </button>

      <div className="absolute top-full mt-2 end-0 w-36 bg-card border border-border rounded-xl shadow-lg overflow-hidden opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-150 z-50">
        {langs.map((l) => (
          <button
            key={l.code}
            onClick={() => setLanguage(l.code)}
            className={`w-full text-start px-4 py-2.5 text-sm transition-colors hover:bg-muted/60 ${
              language === l.code ? "font-semibold text-primary bg-primary/5" : "text-foreground"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}

import * as React from "react";
import TextareaAutosize, { TextareaAutosizeProps } from "react-textarea-autosize";
import { cn } from "@/lib/utils";

export interface AutosizeTextareaProps
  extends Omit<TextareaAutosizeProps, "style"> {
  label?: string;
  error?: string;
}

const AutosizeTextarea = React.forwardRef<HTMLTextAreaElement, AutosizeTextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full relative group">
        {label && (
          <label className="block text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-2">
            {label}
          </label>
        )}
        <TextareaAutosize
          className={cn(
            "flex w-full rounded-xl bg-transparent px-4 py-3 text-base shadow-sm transition-all",
            "border border-border/60 hover:border-border",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
            "placeholder:text-muted-foreground/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "resize-none overflow-hidden",
            error && "border-destructive focus-visible:ring-destructive/20",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <span className="text-xs text-destructive mt-1.5 block">
            {error}
          </span>
        )}
      </div>
    );
  }
);
AutosizeTextarea.displayName = "AutosizeTextarea";

export { AutosizeTextarea };

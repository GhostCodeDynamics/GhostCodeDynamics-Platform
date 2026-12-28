import { ExternalLink } from "lucide-react";
import { cn } from "../utils/cn";

export function BrowserFrame({ src, alt, url, label, className, imgClassName }) {
  const displayUrl = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-elevated",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        {displayUrl && (
          <div className="min-w-0 truncate rounded-md border border-border/70 bg-background/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {displayUrl}
          </div>
        )}
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${label || displayUrl}`}
            className="inline-flex shrink-0 items-center text-muted-foreground transition hover:text-primary"
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span className="w-3" />
        )}
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn("h-full w-full object-cover object-top", imgClassName)}
        />
      </div>
    </div>
  );
}

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

// General ReinWerk Google reviews (not attributed to a specific service).
const reviews = [
  { name: "Madeleine Rühe", text: "Sehr freundliches Personal, gründliche und effiziente Arbeit" },
  { name: "Holger Roscher", text: "Gute Arbeit mit sehr gutem Ergebnis. Freundlich und pünktlich." },
  { name: "Mona Dunkler", text: "Sehr zuverlässiger Service, Ergebnis perfekt. Vielen vielen Dank." },
];

// Same Google Business Profile link as GoogleReviews.
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/HeEVeeSDaEnruM2Z6";

const GoogleLogo = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Google Logo">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const Stars = ({ size }: { size: string }) => (
  <div className="flex">
    {[...Array(5)].map((_, i) => <Star key={i} className={`${size} fill-amber-400 text-amber-400`} />)}
  </div>
);

export function GebaeudeReviews() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const go = (d: number) => setIndex((i) => (i + d + reviews.length) % reviews.length);
  const r = reviews[index];

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-2 mb-3">
        <GoogleLogo className="w-6 h-6" />
        <span className="text-base font-semibold text-foreground">Google Bewertungen</span>
        <Stars size="w-4 h-4" />
        <span className="text-base font-semibold text-foreground">5,0</span>
      </div>

      <div className="relative" aria-roledescription="carousel" aria-label="Kundenbewertungen">
        <div
          className="h-48 rounded-lg p-4 bg-background border border-border shadow-soft select-none"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          aria-live="polite"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-semibold text-foreground shrink-0">{r.name.charAt(0)}</div>
              <span className="text-sm font-semibold text-foreground truncate">{r.name}</span>
            </div>
            <GoogleLogo className="w-5 h-5 shrink-0" />
          </div>
          <div className="mb-3"><Stars size="w-4 h-4" /></div>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">{r.text}</p>
        </div>

        <div className="flex items-center justify-center gap-3 mt-3">
          <Button type="button" variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={() => go(-1)} aria-label="Vorherige Bewertung">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-1.5">
            {reviews.map((_, i) => (
              <button key={i} type="button" onClick={() => setIndex(i)} aria-label={`Bewertung ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? "w-5 bg-primary" : "w-2 bg-border"}`} />
            ))}
          </div>
          <Button type="button" variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={() => go(1)} aria-label="Nächste Bewertung">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 text-center">
        <Button variant="outline" size="lg" className="font-semibold max-md:h-9 max-md:px-3 max-md:text-sm w-full" asChild>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">Alle Bewertungen auf Google ansehen</a>
        </Button>
      </div>
    </div>
  );
}

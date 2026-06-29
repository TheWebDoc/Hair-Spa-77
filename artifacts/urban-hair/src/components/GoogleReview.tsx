import { Star } from "lucide-react";
import type { Review } from "@/data/reviews";

function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

const AVATAR_COLORS = [
  "#1a73e8",
  "#d93025",
  "#188038",
  "#e37400",
  "#9334e6",
  "#129eaf",
];

function avatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "fill-[#fbbc04] text-[#fbbc04]" : "fill-muted text-muted"}
        />
      ))}
    </div>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-foreground/50">
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M12 1l2.4 1.8 3 .1 1 2.8 2.4 1.7-.9 2.9.9 2.9-2.4 1.7-1 2.8-3 .1L12 21l-2.4-1.8-3-.1-1-2.8L3.2 14l.9-2.9-.9-2.9 2.4-1.7 1-2.8 3-.1L12 1z"
        />
        <path
          fill="#fff"
          d="M10.6 14.6l-2.5-2.5 1.1-1.1 1.4 1.4 3.6-3.6 1.1 1.1-4.7 4.7z"
        />
      </svg>
      Verified
    </span>
  );
}

export function GoogleReviewCard({ review }: { review: Review }) {
  const initial = review.name.charAt(0).toUpperCase();
  return (
    <figure className="bg-card border border-border rounded-xl p-7 flex flex-col shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-medium shrink-0"
            style={{ backgroundColor: avatarColor(review.name) }}
            aria-hidden="true"
          >
            {initial}
          </div>
          <div>
            <figcaption className="font-medium text-foreground leading-tight">
              {review.name}
            </figcaption>
            <VerifiedBadge />
          </div>
        </div>
        <GoogleG className="w-5 h-5 shrink-0" />
      </div>

      <Stars rating={review.rating} />

      <blockquote className="text-foreground/80 font-light leading-relaxed mt-4 flex-1">
        {review.text}
      </blockquote>
    </figure>
  );
}

export function GoogleReviewsBadge({ rating = 5, count }: { rating?: number; count: number }) {
  return (
    <div className="inline-flex items-center gap-3 bg-card border border-border rounded-full px-5 py-2.5 shadow-sm">
      <GoogleG className="w-5 h-5" />
      <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
      <Stars rating={Math.round(rating)} />
      <span className="text-sm text-foreground/60">Based on {count}+ Google reviews</span>
    </div>
  );
}

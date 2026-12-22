import { cn } from "@/lib/utils";
import { Link, Navigate, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Edit, X, Star, Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { formatEventDateLine, formatEventPrice, type EventItem } from "@/lib/events";

interface EventCardProps {
  event: EventItem & {
    latitude?: string | null;
    longitude?: string | null;
    distance_km?: number | null;
  };
  className?: string | undefined;
  priority?: boolean;
  imageUrl?: string | undefined;
  variant?: "default" | "featured" | "compact";
  showDistance?: boolean;
  onEdit?: (event: EventItem) => void;
  onDelete?: (eventId: string) => void;
}

export function EventCard({
  event,
  className,
  priority = false,
  imageUrl,
  variant = "default",
  showDistance = false,
  onEdit,
  onDelete,
}: EventCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const priceLabel = formatEventPrice(event.ticket_types);
  const dateLabel = formatEventDateLine(event.starts_at, event.ends_at);
  const bannerUrl = imageUrl ?? event.banner_url;
  const locationLabel = [event.venue, event.city].filter(Boolean).join(", ");
  const distanceLabel =
    showDistance && event.distance_km !== undefined && event.distance_km !== null
      ? `${event.distance_km.toFixed(1)} km away`
      : null;

  const isFeatured = variant === "featured" || event.is_featured;

  const navigate = useNavigate();

  const handleEdit = () => {
    onEdit?.(event);
  };

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    onDelete?.(event.id);
  };

  return (
    <Link
      to="/events/$slug"
      params={{ slug: event.slug }}
      className={cn(
        "group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4",
        variant === "compact"
          ? "grid grid-cols-[minmax(0,1fr)_clamp(7rem,32%,10.5rem)] min-h-56"
          : "flex flex-col",
        className,
      )}
      aria-label={`View ${event.name}`}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-secondary border border-border/70 transition-colors duration-300 group-hover:border-amber-700/40",
          variant === "featured"
            ? "aspect-[3/4] w-full rounded-2xl"
            : "aspect-[3/2] w-full rounded-xl",
          variant === "compact" ? "h-full min-h-56 aspect-auto rounded-xl" : "",
        )}
      >
        {bannerUrl && !imageFailed ? (
          <img
            src={bannerUrl}
            alt={event.name}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-foreground p-5 text-background transition-colors duration-300 group-hover:bg-foreground/95">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-background/60">
              {[event.category, event.city].filter(Boolean).join(" · ")}
            </span>
            <p className="font-display text-2xl leading-[1.02] tracking-tight text-background line-clamp-3">
              {event.name}
            </p>
            {event.venue && <span className="text-xs text-background/70">{event.venue}</span>}
          </div>
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />

        {isFeatured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-amber-700/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-xs rounded shadow-sm">
            <Star className="h-3 w-3" aria-hidden="true" />
            Featured
          </span>
        )}

        {distanceLabel && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 bg-black/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-xs rounded shadow-sm">
            <Navigate to="/events/$slug" params={{ slug: event.slug }} aria-hidden="true" />
            {distanceLabel}
          </span>
        )}

        {event.category && variant !== "compact" && (
          <span className="absolute left-3 bottom-3 inline-flex items-center bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-xs rounded shadow-sm">
            {event.category}
          </span>
        )}

        {variant === "compact" && (
          <div className="absolute inset-0 flex items-end p-4 text-white">
            <div className="w-full">
              <h3 className="font-display text-lg font-bold leading-tight md:text-xl">
                {event.name}
              </h3>
              <p className="mt-1 text-sm text-white/85">{locationLabel}</p>
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 flex gap-2">
          {onEdit !== undefined ||
            (onDelete && (
              <div>
                {onEdit && (
                  <Button
                    variant="outline"
                    size="icon"
                    title="Edit Event"
                    onClick={handleEdit}
                    className="p-1 rounded-md hover:bg-primary/10"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
                {onDelete !== undefined && (
                  <Button
                    variant="destructive"
                    size="icon"
                    title="Delete Event"
                    onClick={handleDelete}
                    className="p-1 rounded-md hover:bg-red-100/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
        </div>
      </div>

      {variant !== "compact" && (
        <div className="flex flex-1 flex-col pt-3.5 pb-4">
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
            <span className="flex items-center gap-1 truncate font-medium text-foreground/80">
              <Calendar className="h-3 w-3 shrink-0 text-amber-700" aria-hidden="true" />
              {dateLabel}
            </span>
            <span className="shrink-0 uppercase tracking-[0.1em] text-[10px] font-semibold text-muted-foreground">
              {event.category}
            </span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 font-display text-[1.35rem] leading-[1.12] text-foreground transition-colors duration-200 group-hover:text-amber-800">
            {event.name}
          </h3>

          {locationLabel && (
            <p className="mt-1 flex items-center gap-1 truncate text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
              <span className="line-clamp-1">{locationLabel}</span>
            </p>
          )}

          {distanceLabel && (
            <p className="mt-1 flex items-center gap-1 truncate text-sm text-sm text-amber-700 font-medium">
              <Navigate to="/events/$slug" params={{ slug: event.slug }} aria-hidden="true" />
              <span className="line-clamp-1">{distanceLabel}</span>
            </p>
          )}

          <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-2.5 text-sm">
            <span className="font-semibold text-foreground">{priceLabel}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
              Tickets
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      )}
    </Link>
  );
}

export function EventCardSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      <div className="aspect-[3/2] w-full animate-pulse bg-secondary rounded-xl" />
      <div className="space-y-2.5 pt-3.5">
        <div className="flex items-center justify-between">
          <div className="h-3 w-28 animate-pulse rounded-xs bg-secondary" />
          <div className="h-3 w-14 animate-pulse rounded-xs bg-secondary" />
        </div>
        <div className="h-6 w-4/5 animate-pulse rounded-xs bg-secondary" />
        <div className="mt-2 border-t border-border/70 pt-2.5 flex justify-between">
          <div className="h-4 w-20 animate-pulse rounded-xs bg-secondary" />
          <div className="h-4 w-12 animate-pulse rounded-xs bg-secondary" />
        </div>
      </div>
    </div>
  );
}

export function EventCardFeatured({
  event,
  className,
  priority = false,
  imageUrl,
}: EventCardProps) {
  return (
    <EventCard
      event={event}
      className={className}
      priority={priority}
      {...(imageUrl ? { imageUrl } : {})}
      variant="featured"
    />
  );
}

export function EventCardCompact({ event, className, priority = false, imageUrl }: EventCardProps) {
  return (
    <EventCard
      event={event}
      className={className}
      priority={priority}
      {...(imageUrl ? { imageUrl } : {})}
      variant="compact"
    />
  );
}

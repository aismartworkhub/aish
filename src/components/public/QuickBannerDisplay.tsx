"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X, ArrowRight, Info, AlertTriangle, Sparkles, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_QUICK_BANNERS, type QuickBannerDemo } from "@/lib/demo-data";

const STYLE_CONFIG: Record<
  string,
  { bg: string; text: string; border: string; icon: React.ElementType }
> = {
  INFO: {
    bg: "bg-blue-600",
    text: "text-white",
    border: "border-blue-700",
    icon: Info,
  },
  PROMOTION: {
    bg: "bg-gradient-to-r from-primary-600 to-primary-500",
    text: "text-white",
    border: "border-primary-700",
    icon: Sparkles,
  },
  WARNING: {
    bg: "bg-amber-500",
    text: "text-white",
    border: "border-amber-600",
    icon: AlertTriangle,
  },
  EVENT: {
    bg: "bg-gradient-to-r from-purple-600 to-indigo-600",
    text: "text-white",
    border: "border-purple-700",
    icon: CalendarCheck,
  },
};

const DISMISSED_STORAGE_KEY = "aish_dismissed_banners";

function getDismissedBanners(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(DISMISSED_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as { ids: string[]; expiry: number };
    if (Date.now() > parsed.expiry) {
      localStorage.removeItem(DISMISSED_STORAGE_KEY);
      return [];
    }
    return parsed.ids;
  } catch {
    return [];
  }
}

function dismissBanner(bannerId: string) {
  const current = getDismissedBanners();
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  const updated = {
    ids: [...new Set([...current, bannerId])],
    expiry: Date.now() + TWENTY_FOUR_HOURS,
  };
  localStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify(updated));
}

interface BannerItemProps {
  banner: QuickBannerDemo;
  onDismiss: (id: string) => void;
}

function BannerItem({ banner, onDismiss }: BannerItemProps) {
  const styleConfig = STYLE_CONFIG[banner.style] || STYLE_CONFIG.INFO;
  const IconComponent = styleConfig.icon;

  const hasCustomColors = banner.backgroundColor && banner.textColor;
  const bgStyle = hasCustomColors
    ? { backgroundColor: banner.backgroundColor! }
    : undefined;
  const textStyle = hasCustomColors
    ? { color: banner.textColor! }
    : undefined;

  const ctaIsExternal = banner.ctaOpenNewTab || banner.ctaLink.startsWith("http");
  const hasCta = banner.ctaText && banner.ctaLink;

  return (
    <div
      className={cn(
        "relative",
        !hasCustomColors && styleConfig.bg,
        !hasCustomColors && styleConfig.text
      )}
      style={bgStyle}
    >
      <div className="container-custom">
        <div className="flex items-center justify-center gap-3 py-3 px-8 text-sm" style={textStyle}>
          <IconComponent size={16} className="shrink-0 opacity-80" />
          <span className="font-semibold shrink-0">{banner.title}</span>
          <span className="hidden sm:inline opacity-80">{banner.description}</span>

          {hasCta && (
            ctaIsExternal ? (
              <a
                href={banner.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold transition-colors backdrop-blur-sm"
              >
                {banner.ctaText}
                <ArrowRight size={12} />
              </a>
            ) : (
              <Link
                href={banner.ctaLink}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold transition-colors backdrop-blur-sm"
              >
                {banner.ctaText}
                <ArrowRight size={12} />
              </Link>
            )
          )}

          {banner.isDismissible && (
            <button
              onClick={() => onDismiss(banner.id)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors opacity-60 hover:opacity-100"
              aria-label="배너 닫기"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function QuickBannerDisplay() {
  const pathname = usePathname();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDismissedIds(getDismissedBanners());
  }, []);

  const handleDismiss = useCallback((id: string) => {
    dismissBanner(id);
    setDismissedIds((prev) => [...prev, id]);
  }, []);

  if (!mounted) return null;

  const now = new Date();

  const visibleBanners = DEMO_QUICK_BANNERS
    .filter((banner) => {
      if (!banner.isActive) return false;
      if (dismissedIds.includes(banner.id)) return false;
      if (!banner.targetPages.includes(pathname)) return false;

      if (banner.startDate) {
        const start = new Date(banner.startDate);
        if (now < start) return false;
      }
      if (banner.endDate) {
        const end = new Date(banner.endDate);
        end.setHours(23, 59, 59, 999);
        if (now > end) return false;
      }

      return true;
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const topBanners = visibleBanners.filter((b) => b.position === "TOP");
  const bottomBanners = visibleBanners.filter((b) => b.position === "BOTTOM");

  return (
    <>
      {topBanners.length > 0 && (
        <div className="w-full z-40">
          {topBanners.map((banner) => (
            <BannerItem
              key={banner.id}
              banner={banner}
              onDismiss={handleDismiss}
            />
          ))}
        </div>
      )}

      {bottomBanners.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40">
          {bottomBanners.map((banner) => (
            <BannerItem
              key={banner.id}
              banner={banner}
              onDismiss={handleDismiss}
            />
          ))}
        </div>
      )}
    </>
  );
}

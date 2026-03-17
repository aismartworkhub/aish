"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, CTA_URL, CTA_TEXT } from "@/lib/constants";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200/80">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* 로고 */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo-aish.png"
              alt="AISH - AI Smart Work Hub"
              width={120}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* 데스크톱 내비게이션 */}
          <nav className="hidden lg:flex items-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-5 py-6 text-[15px] font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary-600"
                    : "text-gray-700 hover:text-primary-600"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary-600" />
                )}
              </Link>
            ))}
          </nav>

          {/* 우측 CTA */}
          <div className="flex items-center gap-3">
            <Link
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              {CTA_TEXT}
              <ChevronRight size={16} />
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700"
              aria-label="메뉴 열기"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="container-custom py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary-600 bg-primary-50"
                    : "text-gray-700 hover:bg-gray-50"
                )}
              >
                {item.label}
                <ChevronRight size={16} className="text-gray-300" />
              </Link>
            ))}
            <div className="pt-3 px-4">
              <Link
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded bg-primary-600 text-white text-center text-sm font-semibold"
              >
                {CTA_TEXT}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

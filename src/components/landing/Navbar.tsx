"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#for-providers", label: "For artisans and vendors" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-black/10 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-14"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/handyman-logo.svg"
            alt=""
            width={30}
            height={30}
            priority
          />
          <span className="text-lg font-bold text-text sm:text-xl">HandyMan</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-text md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <Link
          href="/waitlist"
          className="hidden min-h-11 items-center justify-center rounded-lg bg-gold px-5 text-sm font-semibold text-[#1F1B14] transition-opacity hover:opacity-90 md:inline-flex"
        >
          Join waitlist
        </Link>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/waitlist"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-[#1F1B14]"
          >
            Join waitlist
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text hover:bg-black/5"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <HugeiconsIcon
              icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
              size={22}
            />
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-1 border-t border-black/10 bg-white p-4 shadow-lg md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 text-sm font-medium text-text hover:bg-bg"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

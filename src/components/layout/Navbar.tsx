
"use client";

import { useState } from "react";
import Link from "next/link";

const navigationLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Qualifications", href: "/#qualifications" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Writing", href: "/#writing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
      <nav className="container relative flex min-h-20 items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-lg font-bold tracking-tight"
        >
          AK<span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop contact link */}
        <Link
          href="/#contact"
          className="hidden rounded-lg border border-accent/50 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background lg:inline-flex"
        >
          Contact Me
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 transition-colors hover:border-accent lg:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-foreground transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-foreground transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-foreground transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>

        {/* Mobile navigation panel */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full border-b border-white/10 bg-background p-5 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm text-muted transition-colors hover:bg-surface hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={closeMenu}
                className="mt-3 rounded-lg border border-accent/50 px-4 py-3 text-center text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background"
              >
                Contact Me
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

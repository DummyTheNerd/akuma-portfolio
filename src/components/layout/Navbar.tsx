
const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Qualifications", href: "#qualifications" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Writing", href: "#writing"},
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-md">
      <nav className="container flex min-h-20 items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-tight">
          AK<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-lg border border-accent/50 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background"
        >
          Contact Me
        </a>
      </nav>
    </header>
  );
}

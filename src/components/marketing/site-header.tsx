import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { BRAND_SHORT } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[var(--chrome)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="font-serif text-xl tracking-tight text-gold">
          {BRAND_SHORT}
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          <Link href="/salons" className="hover:text-foreground">
            Salons
          </Link>
          <Link href="/#services" className="hover:text-foreground">
            Services
          </Link>
          <Link href="/#team" className="hover:text-foreground">
            Team
          </Link>
          <Link href="/#faq" className="hover:text-foreground">
            FAQ
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            Contact
          </Link>
          <Link href="/app/profile" className="hover:text-foreground">
            Profile
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild>
            <Link href="/app">Dashboard</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

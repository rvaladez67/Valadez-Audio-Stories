import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/SocialIcons";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-gold/20 bg-midnight/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image
            src="/images/vas-logo.png"
            alt="Valadez Audio Stories logo"
            width={44}
            height={44}
            sizes="44px"
            className="h-10 w-10 shrink-0 rounded-full sm:h-11 sm:w-11"
          />
          <span className="font-display text-lg font-semibold tracking-wide text-champagne sm:text-xl">
            {siteConfig.name}
          </span>
        </Link>
        <nav aria-label="Main" className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link href="/#stories" className="rounded-lg px-2 py-2 text-sm font-medium text-gold hover:text-gold-bright sm:px-3">
            Stories
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-midnight">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/images/vas-logo.png"
            alt="Valadez Audio Stories logo"
            width={40}
            height={40}
            sizes="40px"
            className="h-10 w-10 rounded-full"
            loading="lazy"
          />
          <span className="font-display text-xl font-semibold text-champagne">{siteConfig.name}</span>
        </div>
        <SocialLinks size="sm" />
        <p className="max-w-xl text-sm text-warm-white/70">
          Our series are available to listen to on Pocket FM. Valadez Audio Stories is an independent
          creator and is not owned, operated, or endorsed by Pocket FM.
        </p>
        <p className="text-sm text-warm-white/60">
          © {new Date().getFullYear()} Valadez Audio Stories. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

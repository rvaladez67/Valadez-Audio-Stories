import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getPublishedSeries } from "@/data/series";
import { getSiteUrl, siteConfig } from "@/lib/site";

type Params = { params: Promise<{ id: string }> };

const extra: Record<string, { keywords: string; lookFor: string[] }> = {
  "the-wife-he-failed": {
    keywords: "second chance romance books, billionaire romance audio",
    lookFor: [
      "A separation serious enough that forgiving it has to be earned",
      "A heroine who built a life of her own while she was gone",
      "A grovel that turns into proof, not just an apology",
      "A secret that complicates the reunion instead of solving it",
    ],
  },
  "sealed-dragons-awakening": {
    keywords: "fantasy audio series, dark fantasy audio drama",
    lookFor: [
      "A hero whose new power costs him something every time he uses it",
      "A conspiracy with people inside it who are still unknown",
      "Revenge that keeps asking what it is worth",
    ],
  },
  "the-vote-they-feared": {
    keywords: "corporate thriller audio drama, family drama audio series",
    lookFor: [
      "A workplace conflict with a town's groceries riding on it",
      "A parent making a promise to a child in the middle of a fight he may lose",
      "Secrets held by people with everything to protect",
    ],
  },
  "who-gets-the-dawn": {
    keywords: "fantasy audio series, mythology audio drama",
    lookFor: [
      "A myth retold as a choice with consequences for ordinary people",
      "A mother racing a deadline that is not hers to move",
      "Worlds built from old stories rather than borrowed from them",
    ],
  },
  "the-twelve-second-thief": {
    keywords: "dystopian fantasy audio series, time magic audio drama",
    lookFor: [
      "A system with rules the hero has to out-think rather than out-fight",
      "Family stakes that make every use of power a trade",
      "A debt that survives the person who owed it",
    ],
  },
};

export function generateStaticParams() {
  return getPublishedSeries().map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const series = getPublishedSeries().find((s) => s.id === id);
  if (!series) return {};

  const description = `${series.title} is an original serialized audio drama. ${series.description.split(". ")[0]}. Listen free on Pocket FM.`;
  const meta = extra[series.id];

  return {
    title: `${series.title} | ${series.genres[0]} Audio Drama`,
    description,
    keywords: meta?.keywords.split(", "),
    alternates: { canonical: `/stories/${series.id}` },
    openGraph: {
      type: "article",
      title: series.title,
      description,
      url: `/stories/${series.id}`,
      images: [{ url: series.coverImage, alt: `Official cover art for ${series.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: series.title,
      description,
      images: [series.coverImage],
    },
  };
}

export default async function SeriesPage({ params }: Params) {
  const { id } = await params;
  const all = getPublishedSeries();
  const series = all.find((s) => s.id === id);
  if (!series) notFound();

  const site = getSiteUrl();
  const others = all.filter((s) => s.id !== series.id);
  const meta = extra[series.id];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-warm-white/60">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/#stories" className="hover:text-gold">
            Stories
          </Link>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-12">
          <div className="relative aspect-square w-full max-w-[380px] overflow-hidden rounded-2xl border border-gold/30 bg-midnight">
            <Image
              src={series.coverImage}
              alt={`Official cover art for ${series.title}`}
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-contain"
              priority
            />
          </div>

          <div>
            <ul className="flex flex-wrap gap-2" aria-label="Genres">
              {series.genres.map((g) => (
                <li key={g} className="rounded-full border border-gold/40 px-3 py-1 text-xs font-medium tracking-wide text-champagne">
                  {g}
                </li>
              ))}
            </ul>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] text-champagne sm:text-5xl">
              {series.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-warm-white/85">{series.description}</p>
            <a
              href={series.pocketFmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-gold px-8 text-base font-semibold text-midnight transition hover:bg-gold-bright"
            >
              Listen on Pocket FM
              <span className="sr-only"> — {series.title} (opens in a new tab)</span>
            </a>
            <p className="mt-3 text-sm text-warm-white/60">Free to start. Serialized, episode by episode.</p>
          </div>
        </div>

        {meta && (
          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-champagne">What to look for in a story like this</h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-warm-white/85">
                {meta.lookFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gold/25 bg-navy p-6">
              <h2 className="font-display text-2xl font-semibold text-champagne">How to listen</h2>
              <p className="mt-3 text-base leading-relaxed text-warm-white/80">
                {series.title} is an original serialized audio drama, told in episodes. Start at episode one and
                let the story build; these are built to be binged in order rather than dipped into.
              </p>
            </div>
          </section>
        )}

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-champagne">More worlds to get lost in</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <li key={s.id}>
                <Link href={`/stories/${s.id}`} className="group block h-full rounded-2xl border border-gold/25 bg-navy p-4 transition hover:border-gold/60">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-midnight">
                    <Image
                      src={s.coverImage}
                      alt={`Official cover art for ${s.title}`}
                      fill
                      sizes="(min-width: 1024px) 240px, 50vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold leading-tight text-champagne group-hover:text-gold-bright">
                    {s.title}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-gold">{s.genres[0]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "PodcastSeries",
              name: series.title,
              description: series.description,
              url: `${site}/stories/${series.id}`,
              image: `${site}${series.coverImage}`,
              genre: series.genres,
              inLanguage: "en",
              publisher: { "@type": "Organization", name: siteConfig.name, url: site },
            }),
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}

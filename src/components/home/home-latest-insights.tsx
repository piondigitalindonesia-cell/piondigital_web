import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeReveal } from "@/components/home/home-reveal";
import DotField from "@/components/react-bits/DotField";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { blogRepository } from "@/modules/blog/repository";

const fallbackImages = [
  "/profile-assets/indovisual-seo.jpeg",
  "/profile-assets/saranova-neola-energy.jpeg",
  "/profile-assets/indovisual-equipment.jpeg",
];

const fallbackPosts = [
  {
    id: -1,
    slug: "klarifikasi-bukan-kreativitas",
    title: "Why Clarity Beats Creativity in Web Design",
    excerpt:
      "Website yang kuat dimulai dari pesan yang jelas, struktur yang mudah dipahami, dan keputusan desain yang mendukung tujuan bisnis.",
    publishedAt: "2025-02-04",
    category: "DESIGN STRATEGY",
    featuredImage: fallbackImages[0],
  },
  {
    id: -2,
    slug: "motion-digital-yang-hidup",
    title: "Why Motion Design Makes Your Website Feel Alive",
    excerpt:
      "Gerak yang tepat membantu pengalaman terasa modern, jelas, dan lebih mudah diikuti tanpa mengganggu konten.",
    publishedAt: "2025-02-04",
    category: "SOCIAL MEDIA",
    featuredImage: fallbackImages[1],
  },
  {
    id: -3,
    slug: "template-digital-premium",
    title: "What to Look for in a Premium Framer Template",
    excerpt:
      "Tidak semua template dibuat sama. Kenali detail yang membuat satu pilihan benar-benar layak digunakan.",
    publishedAt: "2025-02-04",
    category: "BRANDING",
    featuredImage: fallbackImages[2],
  },
];

function plainText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/gi, "'")
    .replace(/&#(\d+);/g, (entity, code: string) => {
      const value = Number(code);
      return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function formatPublishedDate(value: string) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return null;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(timestamp);
}

function LatestInsightsLoading() {
  return (
    <section
      aria-label="Memuat insight terbaru"
      className="bg-[#090909] px-5 py-20 text-[#f4f2ee] sm:px-8 sm:py-24 lg:px-7 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-sm text-white/60">Memuat insight terbaru...</p>
      </div>
    </section>
  );
}

export async function HomeLatestInsights() {
  const postsFromCms = await blogRepository.list(3);
  const posts =
    postsFromCms.length > 0
      ? postsFromCms
      : fallbackPosts;

  return (
    <section
      id="insights"
      aria-labelledby="home-insights-title"
      className="relative isolate overflow-hidden bg-[#090909] px-5 py-20 text-[#f4f2ee] sm:px-8 sm:py-24 lg:px-7 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <DotField
          className="pointer-events-none absolute inset-0 opacity-60"
          gradientFrom="#ef4444"
          gradientTo="#d72525"
          dotRadius={1.5}
          dotSpacing={14}
          cursorRadius={240}
          bulgeStrength={0.6}
          glowRadius={160}
        />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 sm:text-xs">
              <span className="sr-only">PION DIGITAL </span>(BLOG)
            </p>
            <ScrollReveal
              id="home-insights-title"
              effect="rise"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={12}
              baseOffset={16}
              stagger={0.04}
              containerClassName="!mt-5 !mb-0 max-w-[980px]"
              textClassName="!text-[clamp(1.75rem,8.8vw,8.2rem)] !leading-[0.82] !font-extrabold !tracking-[-0.09em] !uppercase"
            >
              LATEST INSIGHTS
            </ScrollReveal>
          </div>
          <Link
            href="/blog"
            className="group mb-1 inline-flex min-h-12 w-fit shrink-0 items-center justify-between gap-8 border border-white/15 bg-white/[0.02] px-5 text-xs font-bold uppercase tracking-[0.08em] text-[#ed1c2e] transition-colors hover:border-[#ed1c2e] hover:bg-[#ed1c2e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
          >
            See all
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.78fr_0.78fr]">
            {posts.map((post, index) => {
              const title = plainText(post.title);
              const excerpt = plainText(post.excerpt);
              const date = formatPublishedDate(post.publishedAt);
              const image = post.featuredImage || fallbackImages[index % fallbackImages.length];
              const isFeatured = index === 0;
              const articleHref = post.id < 0 ? "/blog" : `/blog/${post.slug}`;

              return (
                <HomeReveal
                  key={post.id}
                  className="min-w-0 sm:col-span-1 lg:col-span-1"
                  delay={index * 0.07}
                  effect="rise"
                >
                  {isFeatured ? (
                    <article className="h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[500px]">
                      <Link
                        href={articleHref}
                        aria-label={`Baca insight: ${title}`}
                        className="group relative flex h-full min-h-[inherit] overflow-hidden rounded-xl border border-white/15 bg-[#17181b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 90vw, 50vw"
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20"
                        />
                        <span className="absolute left-5 top-5 rounded-full bg-[#f4f2ee] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#101114] sm:left-6 sm:top-6">
                          {post.category ? plainText(post.category) : "Insight"}
                        </span>
                        <span className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                          {date && (
                            <time
                              dateTime={post.publishedAt}
                              className="text-xs font-medium uppercase text-white/70"
                            >
                              {date}
                            </time>
                          )}
                          <span className="mt-3 block max-w-3xl text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
                            {title}
                          </span>
                        </span>
                      </Link>
                    </article>
                  ) : (
                    <article className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0d0e10] lg:min-h-[500px]">
                      <Link
                        href={articleHref}
                        aria-label={`Baca insight: ${title}`}
                        className="group relative block aspect-[1.65] shrink-0 overflow-hidden bg-[#17181b] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#ed1c2e]"
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw"
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-[#f4f2ee] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#101114]">
                          {post.category ? plainText(post.category) : "Insight"}
                        </span>
                      </Link>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        {date && (
                          <time
                            dateTime={post.publishedAt}
                            className="text-[11px] font-medium uppercase text-white/55"
                          >
                            {date}
                          </time>
                        )}
                        <Link
                          href={articleHref}
                          aria-label={`Baca insight: ${title}`}
                          className="mt-auto pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
                        >
                          <h3 className="text-xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-2xl">
                            {title}
                          </h3>
                        </Link>
                        {excerpt && (
                          <p className="mt-2 line-clamp-2 text-sm leading-5 text-white/55">
                            {excerpt}
                          </p>
                        )}
                      </div>
                    </article>
                  )}
                </HomeReveal>
              );
            })}
        </div>
      </div>
    </section>
  );
}

export { LatestInsightsLoading };

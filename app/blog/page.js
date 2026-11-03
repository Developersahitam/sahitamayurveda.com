import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard, { FeaturedPost } from "@/components/blog/PostCard";
import BlogQuizBand from "@/components/blog/BlogQuizBand";
import { getPublishedPosts } from "@/lib/blog";
import { CATEGORIES, DOSHAS } from "@/lib/blogFormat";

export const metadata = pageMetadata({
  title: "The Sahitam Journal — Everyday Ayurveda | Sa-Hitam Ayurveda",
  description:
    "Practical Ayurveda for everyday life: self-care rituals, simple recipes and gut-health guidance, reviewed by Sahitam's physicians.",
  path: "/blog",
});

// Posts are read from Firestore on each request (filters come from the URL);
// scheduled posts therefore appear as soon as their publish time passes.
export const dynamic = "force-dynamic";

function filterHref({ category, dosha }) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (dosha) params.set("dosha", dosha);
  const qs = params.toString();
  return qs ? `/blog?${qs}` : "/blog";
}

function Chip({ href, active, children }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 inline-flex items-center px-4 py-2 rounded-full border text-sm font-manrope font-bold tracking-button transition-colors focus-ring ${
        active
          ? "bg-olive border-olive text-bone"
          : "border-wood/25 text-wood hover:border-wood/60 hover:bg-beige/40"
      }`}
    >
      {children}
    </Link>
  );
}

export default async function BlogPage({ searchParams }) {
  const category = CATEGORIES.some((c) => c.id === searchParams?.category) ? searchParams.category : "";
  const dosha = DOSHAS.some((d) => d.id === searchParams?.dosha) ? searchParams.dosha : "";
  const posts = await getPublishedPosts({ category, dosha });

  const filtered = Boolean(category || dosha);
  const [featured, ...rest] = filtered ? [null, ...posts] : posts;
  const activeCategory = CATEGORIES.find((c) => c.id === category);
  const activeDosha = DOSHAS.find((d) => d.id === dosha);

  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      <Navbar solid />

      <main className="flex-1">
        {/* Masthead */}
        <section className="w-full">
          <div className="max-w-editorial mx-auto px-5 md:px-16 pt-28 md:pt-40 pb-8 md:pb-12">
            <p className="font-eyebrow text-wood tracking-tracked">Ayurveda at home</p>
            <h1 className="font-serif font-bold text-deep-brown text-[44px] sm:text-6xl md:text-[80px] leading-[0.95] tracking-tightest mt-3">
              The Sahitam Journal
            </h1>
            <p className="font-body text-taupe text-[17px] leading-relaxed mt-5 max-w-[56ch]">
              Simple, practical Ayurveda for everyday life — rituals, recipes and gut
              health, reviewed by our physicians.
            </p>
          </div>
        </section>

        {/* Filters — horizontally scrollable on phones */}
        <section className="w-full border-y border-wood/15 bg-bone/80 sticky top-[64px] md:top-[88px] z-30 backdrop-blur-sm">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-3 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Categories" className="flex gap-2 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Chip href={filterHref({ dosha })} active={!category}>All</Chip>
              {CATEGORIES.map((c) => (
                <Chip key={c.id} href={filterHref({ category: c.id, dosha })} active={category === c.id}>
                  {c.label}
                </Chip>
              ))}
            </nav>
            <div className="flex items-center gap-2 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="font-eyebrow text-taupe tracking-tracked shrink-0">Body type</span>
              {DOSHAS.map((d) => (
                <Chip
                  key={d.id}
                  href={filterHref({ category, dosha: dosha === d.id ? "" : d.id })}
                  active={dosha === d.id}
                >
                  {d.label}
                </Chip>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-16 flex flex-col gap-14 md:gap-20">
            {filtered && (
              <div className="flex flex-col gap-2">
                <h2 className="font-serif font-bold text-deep-brown text-3xl md:text-4xl tracking-tightest">
                  {activeCategory ? activeCategory.label : "All articles"}
                  {activeDosha ? <span className="text-wood"> for {activeDosha.label}</span> : null}
                </h2>
                {activeCategory && <p className="font-body text-taupe">{activeCategory.blurb}</p>}
              </div>
            )}

            {posts.length === 0 && (
              <div className="py-16 text-center flex flex-col items-center gap-4">
                <p className="font-serif text-2xl text-deep-brown">New articles are on their way.</p>
                <Link href="/blog" className="font-manrope font-bold text-sm uppercase tracking-button text-olive underline underline-offset-4">
                  See all articles
                </Link>
              </div>
            )}

            {featured && <FeaturedPost post={featured} />}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {rest.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>

        <BlogQuizBand />
      </main>

      <Footer />
    </div>
  );
}

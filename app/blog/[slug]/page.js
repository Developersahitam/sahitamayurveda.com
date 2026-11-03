import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Markdown from "@/components/blog/Markdown";
import PostCard, { formatPostDate } from "@/components/blog/PostCard";
import BlogQuizBand from "@/components/blog/BlogQuizBand";
import { getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { categoryLabel, DOSHAS, youtubeId } from "@/lib/blogFormat";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Article not found" };
  const base = pageMetadata({
    title: `${post.title} | Sahitam Journal`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
  if (post.coverImage) {
    const image = new URL(post.coverImage, SITE_URL).toString();
    base.openGraph = { ...base.openGraph, type: "article", images: [{ url: image }] };
    base.twitter = { ...base.twitter, images: [image] };
  }
  return base;
}

export default async function BlogPostPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post, 3);
  const videoId = youtubeId(post.youtubeUrl);
  const doshaLabels = DOSHAS.filter((d) => post.doshas.includes(d.id));

  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      <Navbar solid />

      <main className="flex-1">
        <article>
          {/* Header */}
          <header className="max-w-editorial mx-auto px-5 md:px-16 pt-28 md:pt-40">
            <div className="max-w-[820px] mx-auto">
              <Link
                href="/blog"
                className="font-manrope font-bold text-xs uppercase tracking-button text-wood hover:text-deep-brown focus-ring inline-flex items-center gap-2"
              >
                <span aria-hidden="true">←</span> The Sahitam Journal
              </Link>

              <p className="font-eyebrow tracking-tracked text-wood mt-8 flex flex-wrap gap-x-2">
                <Link href={`/blog?category=${post.category}`} className="hover:text-deep-brown">
                  {categoryLabel(post.category)}
                </Link>
                <span aria-hidden="true" className="text-wood/40">·</span>
                <span className="text-taupe">{post.readMinutes} min read</span>
              </p>

              <h1 className="font-serif font-bold text-deep-brown text-[40px] sm:text-[56px] md:text-[64px] leading-[0.98] tracking-tightest mt-3">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="font-body text-taupe text-lg sm:text-xl leading-relaxed mt-6 max-w-[60ch]">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-7 pt-5 border-t border-wood/15 flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-sm text-taupe">
                  {post.reviewedBy ? (
                    <>
                      Reviewed by <span className="text-deep-brown font-medium">{post.reviewedBy}</span>
                      <span aria-hidden="true"> · </span>
                    </>
                  ) : null}
                  {formatPostDate(post.publishAt)}
                </p>
                {doshaLabels.length > 0 && (
                  <p className="flex items-center gap-2">
                    <span className="font-eyebrow text-taupe tracking-tracked">Helpful for</span>
                    {doshaLabels.map((d) => (
                      <Link
                        key={d.id}
                        href={`/blog?dosha=${d.id}`}
                        className="px-3 py-1 rounded-full border border-wood/25 text-wood text-xs font-manrope font-bold tracking-button hover:bg-beige/50"
                      >
                        {d.label}
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </header>

          {post.coverImage && (
            <div className="max-w-editorial mx-auto px-0 sm:px-5 md:px-16 mt-8 md:mt-12">
              <img
                src={post.coverImage}
                alt=""
                className="w-full max-w-[1080px] mx-auto aspect-[4/3] sm:aspect-[16/9] object-cover sm:rounded-[2px]"
              />
            </div>
          )}

          {/* Body */}
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-14">
            <div className="max-w-[680px] mx-auto">
              <Markdown body={post.body} />

              {videoId && (
                <section className="mt-12">
                  <p className="font-eyebrow text-wood tracking-tracked">Watch</p>
                  <div className="mt-3 relative w-full aspect-video rounded-[4px] overflow-hidden bg-deep-brown">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      title={`Video: ${post.title}`}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                </section>
              )}

              <p className="mt-12 pt-6 border-t border-wood/15 font-body text-sm text-taupe leading-relaxed">
                This article is general information for wellbeing and is not a substitute for
                medical advice. Please consult a doctor for any health condition, and don&apos;t
                change prescribed medication without speaking to your physician.
              </p>
            </div>
          </div>
        </article>

        <BlogQuizBand />

        {related.length > 0 && (
          <section className="w-full">
            <div className="max-w-editorial mx-auto px-5 md:px-16 py-14 md:py-20">
              <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
                <h2 className="font-serif font-bold text-deep-brown text-3xl md:text-[44px] leading-none tracking-tightest">
                  Keep reading
                </h2>
                <Link href="/blog" className="font-manrope font-bold text-xs uppercase tracking-button text-olive underline underline-offset-4 shrink-0">
                  All articles
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {related.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

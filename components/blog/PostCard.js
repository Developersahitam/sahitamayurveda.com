import Link from "next/link";
import { categoryLabel } from "@/lib/blogFormat";

const FALLBACK_IMAGE = "/images/treatments/abhyanga.jpg";

export function formatPostDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function PostMeta({ post, className = "" }) {
  return (
    <p className={`font-eyebrow tracking-tracked text-wood flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <span>{categoryLabel(post.category)}</span>
      <span aria-hidden="true" className="text-wood/40">·</span>
      <span className="text-taupe">{post.readMinutes} min read</span>
    </p>
  );
}

/** Large lead story at the top of the blog index. */
export function FeaturedPost({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-12 items-center focus-ring rounded-[2px]"
    >
      <div className="overflow-hidden rounded-[2px] bg-beige">
        <img
          src={post.coverImage || FALLBACK_IMAGE}
          alt=""
          className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-4">
        <PostMeta post={post} />
        <h2 className="font-serif font-bold text-deep-brown text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.02] tracking-tightest group-hover:text-wood transition-colors">
          {post.title}
        </h2>
        <p className="font-body text-taupe text-[17px] leading-relaxed max-w-[52ch]">{post.excerpt}</p>
        <span className="font-manrope font-bold text-sm uppercase tracking-button text-olive inline-flex items-center gap-2 mt-1">
          Read the article
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

/** Standard card in the post grid. */
export default function PostCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-4 focus-ring rounded-[2px]">
      <div className="overflow-hidden rounded-[2px] bg-beige">
        <img
          src={post.coverImage || FALLBACK_IMAGE}
          alt=""
          loading="lazy"
          className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <PostMeta post={post} />
        <h3 className="font-serif font-bold text-deep-brown text-[26px] leading-[1.08] tracking-tightest group-hover:text-wood transition-colors">
          {post.title}
        </h3>
        <p className="font-body text-taupe text-[15px] leading-relaxed line-clamp-2">{post.excerpt}</p>
      </div>
    </Link>
  );
}

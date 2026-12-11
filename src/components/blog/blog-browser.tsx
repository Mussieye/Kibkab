"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

export type BlogListItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTime: number;
  author: string;
  featured: boolean;
};

export function BlogBrowser({ posts }: { posts: BlogListItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  );

  const filtered = posts.filter((post) => {
    const haystack = `${post.title} ${post.excerpt} ${post.author} ${post.category}`.toLowerCase();
    const matchesQuery = !query.trim() || haystack.includes(query.trim().toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesQuery && matchesCategory;
  });

  const featured = filtered.filter((post) => post.featured);
  const rest = filtered.filter((post) => !post.featured);

  async function handleNewsletter(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error("failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative max-w-md flex-1">
          <span className="sr-only">Search devotionals</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search devotionals, authors, topics…"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-neutral-200 outline-none transition-colors duration-200 placeholder:text-neutral-600 focus:border-gold/40"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 active:scale-[0.97] ${
                category === item
                  ? "bg-gold text-neutral-950"
                  : "border border-white/[0.08] text-neutral-500 hover:border-gold/25 hover:text-gold"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {featured.map((blog) => (
        <article key={blog.id} className="mb-14">
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111111] transition-colors duration-200 hover:border-gold/20 md:flex">
            <div className="flex items-center justify-center bg-[#16130e] p-10 md:w-1/3">
              <div className="text-center">
                <span className="mb-4 inline-block rounded-full bg-gold/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold/70">
                  Featured
                </span>
                <h3 className="font-serif text-2xl font-bold leading-snug text-neutral-100">{blog.title}</h3>
              </div>
            </div>
            <div className="flex flex-col p-8 md:w-2/3">
              <BlogMeta blog={blog} />
              <h2 className="mb-4 font-serif text-3xl font-bold leading-snug text-neutral-50">{blog.title}</h2>
              <p className="mb-6 flex-grow text-base leading-relaxed text-neutral-500">{blog.excerpt}</p>
              <ReadMore blog={blog} />
            </div>
          </div>
        </article>
      ))}

      {rest.length > 0 && (
        <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((blog) => (
            <article
              key={blog.id}
              className="flex flex-col rounded-2xl border border-white/[0.07] bg-[#111111] p-6 transition-colors duration-200 hover:border-gold/20"
            >
              <BlogMeta blog={blog} />
              <h3 className="mb-3 flex-grow font-serif text-xl font-semibold leading-snug text-neutral-100">{blog.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-neutral-500">{blog.excerpt}</p>
              <ReadMore blog={blog} />
            </article>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <p className="mb-16 py-16 text-center text-neutral-500">No devotionals match that search.</p>
      )}

      <section className="rounded-2xl border border-gold/15 bg-[#0f0e0b] px-8 py-14 text-center">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/60">Stay Connected</p>
        <h2 className="mb-4 font-serif text-3xl font-bold text-neutral-50">Never Miss a Devotional</h2>
        <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-neutral-500">
          Get our latest devotionals and church news delivered straight to your inbox.
        </p>
        {status === "success" ? (
          <p className="text-sm text-gold">You&rsquo;re subscribed. God bless you.</p>
        ) : (
          <form onSubmit={handleNewsletter} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email"
              className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 py-3 text-sm text-neutral-200 outline-none transition-colors duration-200 placeholder:text-neutral-600 focus:border-gold/40"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-xl bg-gold px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-950 transition-transform duration-200 ease-out hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
            >
              {status === "loading" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm text-red-300">We couldn&rsquo;t subscribe that address. Please try again.</p>
        )}
      </section>
    </div>
  );
}

function BlogMeta({ blog }: { blog: BlogListItem }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <span className="rounded-full bg-gold/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold/80">
        {blog.category}
      </span>
      <span className="text-xs text-neutral-600">
        {new Date(blog.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
      </span>
      <span className="text-xs text-neutral-600">{blog.readingTime} min read</span>
    </div>
  );
}

function ReadMore({ blog }: { blog: BlogListItem }) {
  return (
    <div className="mt-auto flex items-center justify-between">
      <p className="text-sm text-neutral-600">By {blog.author}</p>
      <Link
        href={`/blog-devotionals/${blog.slug}`}
        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors duration-200 hover:text-gold-light"
      >
        Read more
      </Link>
    </div>
  );
}

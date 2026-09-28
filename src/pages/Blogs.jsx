// pages/BlogsPage.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Clock, Filter, Tag as TagIcon, AlertCircle } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { API_BASE_URL } from "@/utils/api";

/* ---------------------- Utilities ---------------------- */

const toInt = (v, d) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : d;
};
const fmtDate = (d) => {
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
};
const estReadMins = (text = "", wpm = 200) => {
  const words = text.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean)
    .length;
  return Math.max(1, Math.round(words / wpm));
};

/* ---------------------- Card ---------------------- */

function BlogCard({ blog }) {
  const {
    slug,
    id,
    title,
    summary,
    cover_image,
    published_at,
    createdAt,
    tags = [],
  } = blog || {};


  const awsImageDomain = import.meta.env.VITE_IMAGE_DOMAIN

     const getFullImageUrl = (image) => `${awsImageDomain}/${image}`

   console.log("AWS Image Domain:", awsImageDomain);

  const readMins = estReadMins(summary || "");
  const href = `/blogs/${encodeURIComponent(slug || id)}`;
  const img = getFullImageUrl(cover_image) || "/assets/illustrations/blog-cover-fallback.jpg";

  return (
    <article className="group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <Link to={href} className="block relative">
        <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
          <img
            src={img}
            alt={title}
            className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="p-4">
        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1">
            <Calendar size={14} />
            {fmtDate(published_at || createdAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={14} />
            {readMins} min read
          </span>
        </div>

        {/* Title */}
        <Link to={href} className="mt-2 block">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* Summary */}
        {summary ? (
          <p className="mt-1.5 text-sm text-gray-600 line-clamp-3">{summary}</p>
        ) : null}

        {/* Tags */}
        {Array.isArray(tags) && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] text-gray-700"
              >
                <TagIcon size={12} /> {t}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-4">
          <Link
            to={href}
            className="inline-flex items-center gap-2 text-emerald-700 font-medium hover:text-emerald-800"
          >
            Read more
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------------------- Skeleton ---------------------- */

function CardSkeleton() {
  return (
    <div className="animate-pulse bg-white border rounded-2xl overflow-hidden">
      <div className="aspect-[16/9] bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-40 bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-3 w-full bg-gray-200 rounded" />
        <div className="h-3 w-5/6 bg-gray-200 rounded" />
        <div className="h-8 w-24 bg-gray-200 rounded mt-2" />
      </div>
    </div>
  );
}

/* ---------------------- Page ---------------------- */

export default function BlogsPage() { 
  const [sp, setSp] = useSearchParams();
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(toInt(sp.get("page"), 1));
  const [limit] = useState(toInt(sp.get("limit"), 9));
  const [q, setQ] = useState(sp.get("q") || "");
  const [tag, setTag] = useState(sp.get("tag") || "");
  const [sort, setSort] = useState(sp.get("sort") || "newest"); // newest|oldest

  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  const firstLoadRef = useRef(true);

  // derive available tags from currently loaded items
  const tagSet = useMemo(() => {
    const s = new Set();
    items.forEach((b) => (b?.tags || []).forEach((t) => s.add(t)));
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }, [items]);

  // Push filters into the URL
  useEffect(() => {
    const merged = new URLSearchParams(sp.toString());
    const setOrDelete = (k, v) => {
      if (!v) merged.delete(k);
      else merged.set(k, String(v));
    };
    setOrDelete("q", q.trim());
    setOrDelete("tag", tag.trim());
    setOrDelete("sort", sort);
    setOrDelete("page", String(page));
    setOrDelete("limit", String(limit));
    const next = merged.toString();
    if (next !== sp.toString()) setSp(merged, { replace: !firstLoadRef.current });
    firstLoadRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, tag, sort, page, limit]);

  // Fetch list
  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", String(limit));
        if (q.trim()) params.set("q", q.trim());
        if (tag.trim()) params.set("tag", tag.trim());
        if (sort) params.set("sort", sort);
        // (list endpoint returns published by default)

        const res = await fetch(`${API_BASE_URL}/blogs?${params.toString()}`, {
          signal: controller.signal,
          credentials: "include",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        const rows = Array.isArray(json.data) ? json.data : [];
        setTotal(Number(json.total || 0));
        setTotalPages(Number(json.totalPages || 1));
        setItems((prev) => (page === 1 ? rows : [...prev, ...rows]));
      } catch (e) {
        if (e.name !== "AbortError") {
          setError(e.message || "Failed to load blogs");
        }
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp.toString()]); // re-run when URL params change

  const canLoadMore = page < totalPages;

  const onSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };
  const clearFilters = () => {
    setQ("");
    setTag("");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      {/* Header */}
      <header className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
          Our Blog
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Stories, recipes, and updates from Thanco’s.
        </p>
      </header>

      {/* Controls */}
      <div className="bg-white border rounded p-3 md:p-4 mb-5">
        <form onSubmit={onSearchSubmit} className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="flex-1">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title, summary, or tag…"
              className="w-full rounded-xl border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex gap-2 items-center">
            <div className="relative">
              <select
                value={tag}
                onChange={(e) => {
                  setTag(e.target.value);
                  setPage(1);
                }}
                className="appearance-none rounded-xl border px-3 py-2.5 pr-9 text-sm bg-white"
                aria-label="Filter by tag"
              >
                <option value="">All tags</option>
                {tagSet.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <TagIcon
                size={16}
                className="text-gray-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="appearance-none rounded-xl border px-3 py-2.5 pr-9 text-sm bg-white"
                aria-label="Sort blogs"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
              <Filter
                size={16}
                className="text-gray-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-emerald-600 text-white text-sm px-4 py-2.5 hover:bg-emerald-700"
            >
              Search
            </button>

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-xl border text-sm px-4 py-2.5 hover:bg-gray-50"
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-rose-700">
          <AlertCircle size={18} className="mt-0.5" />
          <div>
            <p className="font-medium">Failed to load blogs</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Grid / Skeleton / Empty */}
      {loading && items.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16">
          <img
            src="/assets/illustrations/empty-results-icecream.svg"
            alt=""
            className="mx-auto h-40 w-40 opacity-90"
            loading="lazy"
          />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            No blog posts yet
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Try changing filters or check back later.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3 text-sm text-gray-600">
            Showing <span className="font-medium">{items.length}</span> of{" "}
            <span className="font-medium">{total}</span> posts
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {items.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>

          {/* Load more */}
          <div className="flex justify-center mt-8">
            {loading ? (
              <button
                className="inline-flex items-center rounded-xl border px-4 py-2.5 text-sm"
                disabled
              >
                Loading…
              </button>
            ) : canLoadMore ? (
              <button
                className="inline-flex items-center rounded-xl border px-4 py-2.5 text-sm hover:bg-gray-50"
                onClick={() => setPage((p) => p + 1)}
              >
                Load more
              </button>
            ) : (
              <span className="text-xs text-gray-500">You’ve reached the end.</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

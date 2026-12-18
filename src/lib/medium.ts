export type MediumArticle = {
  title: string;
  link: string;
  pubDate: string;
  formattedDate: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  thumbnail: string | null;
};

const fallbackArticles: MediumArticle[] = [
  {
    title: "Building Reliable RAG Pipelines: Lessons from Production",
    link: "https://medium.com/@YOUR_MEDIUM_HANDLE",
    pubDate: "2026-01-15T10:00:00Z",
    formattedDate: "Jan 15, 2026",
    readTime: "6 min read",
    excerpt:
      "What actually breaks when you move retrieval-augmented generation out of a notebook and into production, and the guardrails that keep it honest.",
    tags: ["RAG", "LLM", "Production"],
    thumbnail: null,
  },
  {
    title: "Why Data Scientists Should Care About API Latency",
    link: "https://medium.com/@YOUR_MEDIUM_HANDLE",
    pubDate: "2025-12-08T10:00:00Z",
    formattedDate: "Dec 8, 2025",
    readTime: "4 min read",
    excerpt:
      "A model that takes 8 seconds to respond is a model nobody uses. A practical look at the last mile between notebook and product.",
    tags: ["Data Science", "FastAPI", "Deployment"],
    thumbnail: null,
  },
];

function decodeEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(input: string): string {
  return decodeEntities(input.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractFirstTag(xml: string, tag: string): string | null {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = xml.match(re);
  return m ? m[1].trim() : null;
}

function extractCdataOrText(raw: string): string {
  const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return (cdata ? cdata[1] : raw).trim();
}

function estimateReadTime(text: string): string {
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

function formatDate(input: string): string {
  const d = new Date(input);
  if (isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Extract the first real image URL from a Medium article's HTML body.
 * Skips 1x1 tracking pixels (e.g. stat?event=post.clientViewed).
 */
function extractThumbnail(html: string): string | null {
  const matches = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)];

  for (const match of matches) {
    const src = decodeEntities(match[1].trim());
    if (!/^https?:\/\//i.test(src)) continue;
    if (/stat\?event=/.test(src)) continue;
    if (/\/_\/stat/.test(src)) continue;
    if (/medium\.com\/_\/stat/.test(src)) continue;
    return src;
  }

  return null;
}

export async function getMediumArticles(): Promise<MediumArticle[]> {
  "use cache";

  const username = process.env.MEDIUM_USERNAME?.replace(/^@/, "").trim();

  if (!username) {
    return fallbackArticles;
  }

  try {
    const res = await fetch(`https://medium.com/feed/@${username}`, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio-rss-reader)" },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return fallbackArticles;

    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((m) => m[1]);

    if (items.length === 0) return fallbackArticles;

    const articles: MediumArticle[] = items.map((item) => {
      const title = stripHtml(extractCdataOrText(extractFirstTag(item, "title") || ""));
      const link = stripHtml(extractFirstTag(item, "link") || "#");
      const pubDateRaw = extractFirstTag(item, "pubDate") || "";
      const contentRaw =
        extractFirstTag(item, "content:encoded") ||
        extractFirstTag(item, "description") ||
        "";
      const rawContent = extractCdataOrText(contentRaw);

      const plain = stripHtml(rawContent);
      const excerpt = plain.slice(0, 160).trim() + (plain.length > 160 ? "…" : "");

      const tags = [...item.matchAll(/<category><!\[CDATA\[(.*?)\]\]><\/category>/gi)]
        .map((m) => m[1].trim())
        .filter(Boolean)
        .slice(0, 4);

      const thumbnail = extractThumbnail(rawContent);

      return {
        title: title || "Untitled",
        link,
        pubDate: pubDateRaw,
        formattedDate: formatDate(pubDateRaw),
        readTime: estimateReadTime(plain),
        excerpt,
        tags,
        thumbnail,
      };
    });

    return articles;
  } catch {
    return fallbackArticles;
  }
}

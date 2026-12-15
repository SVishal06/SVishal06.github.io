const HASHNODE_PUBLICATION = "vishalbuild.hashnode.dev";
const BLOG_URL = `https://${HASHNODE_PUBLICATION}`;
const FEED_URL = `${BLOG_URL}/rss.xml`;
const MAX_POSTS = 6;

type Post = {
  title: string;
  brief: string;
  publishedAt: string;
  url: string;
};

// Hashnode's GraphQL API became a paid (Pro) feature in May 2026, and the
// blog's RSS feed sends no CORS headers, so a browser cannot read either.
// This is a server component: on a static export it runs once at build time
// and the posts are baked into the page. New posts appear on the next deploy.
async function loadPosts(): Promise<Post[]> {
  try {
    const response = await fetch(FEED_URL, { cache: "force-cache" });
    if (!response.ok) return [];

    const xml = await response.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1]);

    return items
      .map((item) => ({
        title: readTag(item, "title"),
        brief: readTag(item, "description"),
        publishedAt: readTag(item, "pubDate"),
        url: readTag(item, "link")
      }))
      .filter((post) => post.title && post.url.startsWith(`${BLOG_URL}/`))
      .slice(0, MAX_POSTS);
  } catch {
    return [];
  }
}

function readTag(item: string, tag: string) {
  const match = item.match(
    new RegExp(`<${tag}>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))</${tag}>`)
  );
  return decodeEntities((match?.[1] ?? match?.[2] ?? "").trim());
}

function decodeEntities(text: string) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(parsed);
}

export async function HashnodePostPreviews() {
  const posts = await loadPosts();

  if (posts.length === 0) {
    return (
      <p>
        <a href={BLOG_URL} target="_blank" rel="noreferrer" className="button">
          Visit the blog
        </a>
      </p>
    );
  }

  return (
    <>
      <div className="post-list">
        {posts.map((post) => (
          <a key={post.url} href={post.url} target="_blank" rel="noreferrer" className="post">
            <span className="meta">{formatDate(post.publishedAt)}</span>
            <h3>{post.title}</h3>
            <p>{post.brief}</p>
            <span className="text-link">Read post</span>
          </a>
        ))}
      </div>
      <p className="writing__more">
        <a href={BLOG_URL} target="_blank" rel="noreferrer" className="text-link">
          All posts on Hashnode
        </a>
      </p>
    </>
  );
}

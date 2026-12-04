import type { BlogPost } from "@/lib/schemas/blogPost";

import Link from "next/link";

interface MoreArticlesProps {
	posts:BlogPost[];
}

export function MoreArticles({ posts }: MoreArticlesProps) {
  
  const displayPosts = posts.slice(0, 2);

  if (displayPosts.length === 0) return null;

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <p className="mb-4 text-[0.62rem] tracking-[0.15em] text-[#f0ead6]/50">
        MORE ARTICLES
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {displayPosts.map((post) => {
          const isExternal = post.source === "extern";
          const itemLink = isExternal ? post.url : `/articles/${post.slug}`;

          const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          });

          return (
            <Link
              key={`${post.source}-${post.slug}-${post.url}`}
              href={itemLink || "#"}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="block rounded-[2px] border border-[#f0ead6]/20 bg-[#0b0f1a] p-5 text-[#f0ead6] no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[#f0ead6]/55"
            >
              <div className="mb-2 flex flex-wrap gap-1.5">
                <span className="rounded-[2px] border border-[#0b0f1a]/20 px-[5px] py-px text-[0.55rem] tracking-[0.1em] text-[#0b0f1a] uppercase">
                  {isExternal ? "EXTERNAL" : "ARTICLE"}
                </span>
                {post.tags?.filter((tag) => tag.trim()).slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[2px] border border-[#0b0f1a]/20 px-[5px] py-px text-[0.55rem] tracking-[0.1em] text-[#0b0f1a] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mb-1.5 text-[0.95rem] font-extrabold leading-[1.2] text-[#0b0f1a]">
                {post.title}
              </p>

              <p className="text-[0.58rem] text-[#0b0f1a]/45">
                {formattedDate} {post.readTime ? `· ${post.readTime}` : ""}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

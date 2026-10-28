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
        WEITERE ARTIKEL
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {displayPosts.map((post) => {
          const isExternal = post.source === "extern";
          const itemLink = isExternal ? post.url : `/articles/${post.slug}`;

          const formattedDate = new Date(post.date).toLocaleDateString("de-DE", {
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
                <span className="rounded-[2px] border border-[#f0ead6]/40 px-[5px] py-px text-[0.75rem] tracking-[0.1em] text-[#f0ead6] uppercase">
                  {isExternal ? "EXTERN" : "ARTIKEL"}
                </span>
                {post.tags?.filter((tag) => tag.trim()).slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[2px] border border-[#f0ead6]/25 px-[5px] py-px text-[0.75rem] tracking-[0.1em] text-[#f0ead6]/80 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mb-1.5 text-[1.125rem] font-extrabold leading-[1.2] text-[#f0ead6]">
                {post.title}
              </p>

              <p className="text-[0.8rem] text-[#f0ead6]/65">
                {formattedDate} {post.readTime ? `· ${post.readTime} Min.` : ""}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

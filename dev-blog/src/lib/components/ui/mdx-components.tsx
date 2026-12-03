// src/lib/mdx-components.tsx
import type { MDXComponents } from "mdx/types";
import type { ArticleContentImage } from "@/lib/types/article";

export function ArticleImageFigure({ image }: { image: ArticleContentImage }) {
  const figure = (
    <figure className="my-8 overflow-hidden rounded-md border border-border bg-card">
      <img
        src={image.src}
        alt={image.alt}
        className="h-auto w-full object-cover"
      />
      {image.caption && (
        <figcaption className="px-4 py-3 text-sm text-white/80">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );

  if (!image.href) return figure;

  const isExternal = image.href.startsWith("https://");

  return (
    <a
      href={image.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={image.alt}
      className="block"
    >
      {figure}
    </a>
  );
}

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-10 mb-5 text-3xl font-bold leading-tight tracking-tight text-white" {...props} />
  ),
  h2: (props) => (
    <h2 className="mt-12 mb-6 border-l-4 border-accent pl-4 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-9 mb-4 text-xl font-semibold leading-snug text-violet-200" {...props} />
  ),
  p: (props) => (
    <p className="mb-6 text-lg leading-8 text-white/95" {...props} />
  ),
  strong: (props) => (
    <strong className="font-bold text-white" {...props} />
  ),
  a: (props) => (
    <a className="font-medium text-emerald-300 underline decoration-emerald-300/70 underline-offset-4 hover:text-emerald-200" {...props} />
  ),
  blockquote: (props) => (
    <blockquote className="my-8 border-l-4 border-accent bg-white/[0.06] py-3 pl-5 text-white/90 italic" {...props} />
  ),
  code: (props) => (
    <code className="rounded bg-primary/80 px-1.5 py-0.5 font-mono text-accent border" {...props} />
  ),
  pre: (props) => (
    <pre className="my-8 overflow-x-auto rounded border bg-card p-5 font-mono text-base leading-7 text-white" {...props} />
  ),
  ul: (props) => (
    <ul className="mb-7 list-disc space-y-3 pl-7 text-lg leading-8 text-white/95" {...props} />
  ),
  ol: (props) => (
    <ol className="mb-7 list-decimal space-y-3 pl-7 text-lg leading-8 text-white/95" {...props} />
  ),
};
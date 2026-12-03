// types/article.ts
import { z } from "zod";

export const articleContentImageSchema = z.object({
	id: z.string().min(1),
	src: z.string().min(1),
	alt: z.string().min(1),
	caption: z.string().optional(),
	href: z
		.string()
		.optional()
		.refine(
			(value) =>
				value === undefined ||
				value.startsWith("https://") ||
				(value.startsWith("/") && !value.startsWith("//")),
			"Image links must use HTTPS or a local path",
		),
});

export const articleFrontmatterSchema = z.object({
	title: z.string(),
	slug: z.string(),
	publishedAt: z.string(),
	featured: z.boolean().default(false),
	tags: z.array(z.string()).default([]),
	excerpt: z.string(),
	image: z.string().optional(),
	imageAlt: z.string().optional(),
	images: z.array(articleContentImageSchema).default([]),
	category: z.string().optional(),
	readTime: z.string().optional(),
	source: z.enum(["eigen", "extern"]).optional(),
});
 
export type ArticleFrontmatter = z.infer<typeof articleFrontmatterSchema>;
export type ArticleContentImage = z.infer<typeof articleContentImageSchema>;

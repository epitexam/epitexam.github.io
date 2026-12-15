import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			heroImageDescription: z.string().optional(),
			tags: z.array(z.string()).default([]),
			draft: z.boolean().default(true),
			teaser: z.boolean().default(false),
			progress: z.number().int().min(0).max(100).optional(),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/project', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) => z.object({
		title: z.string(),
		description: z.string(),
		categoryTag: z.string().default("Full-Stack"),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: image().optional(),
		heroImageDescription: z.string().optional(),
		technologies: z.array(z.string()).default([]),
		liveUrl: z.string().url().optional(),
		sourceUrl: z.string().url().optional(),
		featured: z.boolean().default(false),
		draft: z.boolean().default(true)
	}),
});

export const collections = { blog, projects };

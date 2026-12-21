import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog categories. Keep this list in sync with the "category" options in .pages.yml.
export const CATEGORIES = [
	'AI Alignment',
	'AI for Climate',
	'Temperature Modeling',
	'AI 2027 Scenarios',
] as const;

const posts = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		date: z.coerce.date(),
		category: z.enum(CATEGORIES).default('AI Alignment'),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { posts };

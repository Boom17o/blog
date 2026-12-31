import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { STATUS_KEYS, TOPIC_KEYS } from './consts';

/** 筆記：從 HackMD 搬來的數位花園 */
const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		topic: z.enum(TOPIC_KEYS),
		status: z.enum(STATUS_KEYS),
		tags: z.array(z.string()).default([]),
		updated: z.coerce.date().optional(),
		featured: z.boolean().default(false),
		source: z.enum(['hackmd', 'medium', 'original']).default('original'),
		draft: z.boolean().default(false),
	}),
});

/** 文章：長篇、有觀點的文章（之後從 Medium 搬過來） */
const writing = defineCollection({
	loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.enum(['觀點', '心得', '教學']).default('觀點'),
		tags: z.array(z.string()).default([]),
		mediumUrl: z.string().url().optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { notes, writing };

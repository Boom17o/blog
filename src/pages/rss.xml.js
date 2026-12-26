import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const writing = await getCollection('writing', ({ data }) => !data.draft);
	const notes = await getCollection('notes', ({ data }) => !data.draft);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>zh-TW</language>',
		items: [
			...writing.map((post) => ({
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				link: `/writing/${post.id}/`,
			})),
			...notes.map((note) => ({
				title: `［筆記］${note.data.title}`,
				description: note.data.description,
				pubDate: note.data.updated,
				link: `/notes/${note.id}/`,
			})),
		],
	});
}

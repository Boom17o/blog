// 把 Medium 官方匯出的 posts/*.html 轉成網站筆記（src/content/notes/medium-<id>.md）
// 用法：node scripts/import-medium.mjs <Medium posts 資料夾> [--download-images] [--skip=id1,id2]
//
// 自動略過 draft_*.html 草稿，保留原始發布日期（寫入 updated）並自動分類主題。
// 重複執行是安全的。

import { access, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const srcDir = args.find((a) => !a.startsWith('--'));
const downloadImages = args.includes('--download-images');
const skipArg = args.find((a) => a.startsWith('--skip='));
const skipIds = new Set(
	skipArg ? skipArg.slice('--skip='.length).split(',').map((s) => s.trim()).filter(Boolean) : [],
);

if (!srcDir) {
	console.error('用法：node scripts/import-medium.mjs <Medium posts 資料夾> [--download-images] [--skip=id1,id2]');
	process.exit(1);
}

const notesDir = path.join(root, 'src', 'content', 'notes');
await mkdir(notesDir, { recursive: true });

const ENTITIES = {
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&quot;': '"',
	'&#39;': "'",
	'&apos;': "'",
	'&nbsp;': ' ',
	'&#x200A;': ' ',
	'&#8202;': ' ',
	'&mdash;': '—',
	'&ndash;': '–',
	'&hellip;': '…',
};

function decodeEntities(str) {
	return str
		.replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp|#x200A|#8202|mdash|ndash|hellip);/g, (m) => ENTITIES[m] ?? m)
		.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
		.replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
		.replace(/\u00a0/g, ' ')
		.replace(/\u200a/g, ' ');
}

function stripTags(html) {
	return decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

function inlineToMd(html) {
	return html
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, (_, inner) => {
			const t = inner.trim();
			return t ? `**${t}**` : '';
		})
		.replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, (_, inner) => {
			const t = inner.trim();
			return t ? `**${t}**` : '';
		})
		.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, (_, inner) => {
			const t = inner.trim();
			return t ? `*${t}*` : '';
		})
		.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => `\`${decodeEntities(inner.replace(/<[^>]+>/g, ''))}\``)
		.replace(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
			const label = stripTags(text) || href;
			const url = decodeEntities(href);
			return `[${label}](${url})`;
		})
		.replace(/<[^>]+>/g, '');
}

const exists = (p) =>
	access(p).then(
		() => true,
		() => false,
	);

const EXT_BY_TYPE = {
	'image/png': '.png',
	'image/jpeg': '.jpg',
	'image/gif': '.gif',
	'image/webp': '.webp',
};

async function maybeDownloadImage(url, slug, index) {
	if (!downloadImages) return url;
	const imgDir = path.join(root, 'public', 'notes', slug);
	await mkdir(imgDir, { recursive: true });
	const urlExt = path.extname(new URL(url).pathname).toLowerCase() || '';
	const base = path.join(imgDir, String(index).padStart(3, '0'));
	if (urlExt && (await exists(base + urlExt))) return `/notes/${slug}/${String(index).padStart(3, '0')}${urlExt}`;
	try {
		const res = await fetch(url, { redirect: 'follow' });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const type = (res.headers.get('content-type') || '').split(';')[0].trim();
		const ext = urlExt || EXT_BY_TYPE[type] || '.png';
		const filename = `${String(index).padStart(3, '0')}${ext}`;
		await writeFile(path.join(imgDir, filename), Buffer.from(await res.arrayBuffer()));
		return `/notes/${slug}/${filename}`;
	} catch {
		return url;
	}
}

async function htmlBodyToMarkdown(bodyHtml, slug) {
	let html = bodyHtml;
	// Remove duplicate leading title heading inside Medium body
	html = html.replace(/<h3[^>]*class="[^"]*graf--title[^"]*"[^>]*>[\s\S]*?<\/h3>/i, '');
	// Remove Medium section wrappers and dividers
	html = html.replace(/<div class="section-divider"><hr[^>]*><\/div>/gi, '\n\n---\n\n');

	// Replace figures/images with placeholders first
	const images = [];
	html = html.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/gi, (_, inner) => {
		const imgMatch = inner.match(/<img[^>]+src="([^"]+)"[^>]*>/i);
		if (!imgMatch) return '';
		const capMatch = inner.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i);
		const caption = capMatch ? stripTags(capMatch[1]) : '';
		const idx = images.length + 1;
		images.push({ url: decodeEntities(imgMatch[1]), caption, idx });
		return `\n\n__IMG_PLACEHOLDER_${idx}__\n\n`;
	});

	// Replace pre blocks with placeholders
	const pres = [];
	html = html.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, inner) => {
		const text = decodeEntities(
			inner.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ''),
		).replace(/^\n+|\n+$/g, '');
		const idx = pres.length + 1;
		pres.push(text);
		return `\n\n__PRE_PLACEHOLDER_${idx}__\n\n`;
	});

	// Convert lists
	html = html.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, inner) => {
		let i = 0;
		const items = [...inner.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => {
			i++;
			return `${i}. ${decodeEntities(inlineToMd(m[1])).trim()}`;
		});
		return `\n\n${items.join('\n')}\n\n`;
	});
	html = html.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, inner) => {
		const items = [...inner.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(
			(m) => `- ${decodeEntities(inlineToMd(m[1])).trim()}`,
		);
		return `\n\n${items.join('\n')}\n\n`;
	});

	// Convert headings, blockquotes, paragraphs
	html = html
		.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, inner) => `\n\n## ${stripTags(inner)}\n\n`)
		.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, inner) => `\n\n## ${stripTags(inner)}\n\n`)
		.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, inner) => `\n\n### ${stripTags(inner)}\n\n`)
		.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, inner) => `\n\n#### ${stripTags(inner)}\n\n`)
		.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
			const text = decodeEntities(inlineToMd(inner)).trim();
			return `\n\n${text
				.split('\n')
				.map((line) => `> ${line}`)
				.join('\n')}\n\n`;
		})
		.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
			const text = decodeEntities(inlineToMd(inner)).trim();
			return text ? `\n\n${text}\n\n` : '';
		})
		.replace(/<\/?(?:section|div|article|header|footer|span)[^>]*>/gi, '')
		.replace(/<[^>]+>/g, '');

	html = decodeEntities(html);

	// Restore pre blocks
	for (let i = 0; i < pres.length; i++) {
		html = html.replace(`__PRE_PLACEHOLDER_${i + 1}__`, `\`\`\`\n${pres[i]}\n\`\`\``);
	}

	// Restore images
	for (const img of images) {
		const finalSrc = await maybeDownloadImage(img.url, slug, img.idx);
		const mdImg = img.caption ? `![${img.caption}](${finalSrc})\n\n*${img.caption}*` : `![](${finalSrc})`;
		html = html.replace(`__IMG_PLACEHOLDER_${img.idx}__`, mdImg);
	}

	return html
		.replace(/^(?:\s*---\s*\n)+/, '')
		.replace(/(?:\n\s*---\s*)+$/, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function classifyTopic(title, tags) {
	const text = `${title} ${tags.join(' ')}`.toLowerCase();
	if (/風險|治理|衝擊|trism|altai|iso\s*42|eu\s*ai|問責|合規/.test(text)) return 'ai-governance';
	if (/讀書|一年計畫|考照|心得|推廣窗口/.test(text)) return 'essay';
	if (/perceptron|mlp|numpy|machine\s*learning|deep\s*learning|機器學習|人工智慧|llm|gpt|ai/.test(text))
		return 'ai';
	if (/資安|security|owasp|cyber|零信任|漏洞/.test(text)) return 'security';
	return 'dev';
}

function yamlStr(str) {
	return JSON.stringify(str.replace(/\r?\n/g, ' ').trim());
}

const files = (await readdir(srcDir)).filter((f) => f.endsWith('.html') && !f.startsWith('draft_')).sort();
let imported = 0;
let skipped = 0;

for (const file of files) {
	const idMatch = file.match(/-([0-9a-f]{8,})\.html$/i);
	const postId = idMatch ? idMatch[1] : path.basename(file, '.html');
	if (skipIds.has(postId)) {
		skipped++;
		continue;
	}

	const raw = await readFile(path.join(srcDir, file), 'utf8');
	const titleMatch = raw.match(/<h1 class="p-name">([\s\S]*?)<\/h1>/i);
	const dateMatch =
		raw.match(/<time[^>]+class="dt-published"[^>]+datetime="([^"]+)"/i) ||
		file.match(/^(\d{4}-\d{2}-\d{2})_/);
	const bodyMatch = raw.match(/<section data-field="body" class="e-content">([\s\S]*?)<\/section>\s*<footer>/i);
	const canonicalMatch = raw.match(/<a[^>]+href="([^"]+)"[^>]*class="p-canonical"/i);
	const tags = [...raw.matchAll(/<a[^>]+class="p-tag"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => stripTags(m[1]));

	if (!titleMatch || !bodyMatch) continue;

	const title = stripTags(titleMatch[1]);
	const dateStr = dateMatch ? dateMatch[1].slice(0, 10) : '';
	const canonical = canonicalMatch ? decodeEntities(canonicalMatch[1]) : '';
	const slug = `medium-${postId}`;
	const topic = classifyTopic(title, tags);
	const body = await htmlBodyToMarkdown(bodyMatch[1], slug);

	const plainExcerpt = body
		.replace(/```[\s\S]*?```/g, '')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[#>*_`~-]+/g, '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, 90);
	const description = plainExcerpt ? `${plainExcerpt}${plainExcerpt.length >= 90 ? '…' : ''}` : title;

	const fm = [
		'---',
		`title: ${yamlStr(title)}`,
		`description: ${yamlStr(description)}`,
		`topic: ${topic}`,
		'status: evergreen',
		`tags: ${JSON.stringify(tags.slice(0, 5))}`,
		dateStr ? `updated: ${dateStr}` : null,
		'source: medium',
		'---',
	]
		.filter(Boolean)
		.join('\n');

	const footer = canonical ? `\n\n---\n\n*原文發布於 [Medium](${canonical})（${dateStr}）*` : '';
	await writeFile(path.join(notesDir, `${slug}.md`), `${fm}\n\n${body}${footer}\n`, 'utf8');
	imported++;
}

console.log(`完成：匯入 ${imported} 篇，略過 ${skipped} 篇。`);

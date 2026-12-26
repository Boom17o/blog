// 把 HackMD 匯出的 Markdown 轉成網站筆記，並把圖片下載到 public/notes/<slug>/
// 用法：node scripts/import-hackmd.mjs <HackMD 匯出資料夾>
//
// 要匯入哪些筆記、標題、主題、成熟度，都在 scripts/hackmd-manifest.json 設定。
// 重複執行是安全的：已經下載過的圖片會被略過。

import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = process.argv[2];
if (!srcDir) {
	console.error('用法：node scripts/import-hackmd.mjs <HackMD 匯出資料夾>');
	process.exit(1);
}

const manifest = JSON.parse(await readFile(path.join(root, 'scripts', 'hackmd-manifest.json'), 'utf8'));
const notesDir = path.join(root, 'src', 'content', 'notes');
await mkdir(notesDir, { recursive: true });

const IMG_RE = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)(?:\s+=\d*x\d*)?(?:\s+"[^"]*")?\)/g;
const EXT_BY_TYPE = {
	'image/png': '.png',
	'image/jpeg': '.jpg',
	'image/gif': '.gif',
	'image/webp': '.webp',
	'image/svg+xml': '.svg',
};

const exists = (p) =>
	access(p).then(
		() => true,
		() => false,
	);

async function download(url, destNoExt) {
	const urlExt = path.extname(new URL(url).pathname).toLowerCase();
	if (urlExt && (await exists(destNoExt + urlExt))) return destNoExt + urlExt;

	let lastErr;
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const res = await fetch(url, { redirect: 'follow' });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const type = (res.headers.get('content-type') || '').split(';')[0].trim();
			const ext = urlExt || EXT_BY_TYPE[type] || '.png';
			const dest = destNoExt + ext;
			await writeFile(dest, Buffer.from(await res.arrayBuffer()));
			return dest;
		} catch (err) {
			lastErr = err;
			await new Promise((r) => setTimeout(r, 500 * attempt));
		}
	}
	throw new Error(`下載失敗 ${url}：${lastErr?.message}`);
}

/** 移除第一個 H1（網站會用 frontmatter 的 title 當標題），其餘 H1 降成 H2 */
function normalizeHeadings(body) {
	const lines = body.split('\n');
	let inFence = false;
	let removedFirst = false;
	const kept = lines.filter((line, i) => {
			if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
			if (!inFence && !removedFirst && /^# /.test(line)) {
				removedFirst = true;
				return lines.slice(0, i).every((l) => l.trim() === '') ? false : true;
			}
			return true;
		});
	inFence = false;
	return kept
		.map((line) => {
			if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
			return !inFence && /^# /.test(line) ? '#' + line : line;
		})
		.join('\n');
}

const yaml = (v) => JSON.stringify(v);

let totalImages = 0;
const failures = [];

for (const entry of manifest) {
	const raw = await readFile(path.join(srcDir, `${entry.file}.md`), 'utf8');
	let body = raw
		.replace(/^\uFEFF/, '')
		.replace(/\r\n/g, '\n')
		.replace(/^---\n[\s\S]*?\n---[ \t]*\n/, '');
	body = normalizeHeadings(body).replace(/^\s+/, '').replace(/\n{3,}/g, '\n\n');

	// 下載圖片
	const imgDir = path.join(root, 'public', 'notes', entry.slug);
	await mkdir(imgDir, { recursive: true });
	const urls = [...new Set([...body.matchAll(IMG_RE)].map((m) => m[2]))];
	const local = new Map();
	for (let i = 0; i < urls.length; i += 6) {
		await Promise.all(
			urls.slice(i, i + 6).map(async (url, j) => {
				const n = String(i + j + 1).padStart(3, '0');
				const base = path.basename(new URL(url).pathname, path.extname(new URL(url).pathname));
				try {
					const dest = await download(url, path.join(imgDir, `${n}-${base}`));
					local.set(url, `/notes/${entry.slug}/${path.basename(dest)}`);
				} catch (err) {
					failures.push(err.message);
				}
			}),
		);
	}
	totalImages += local.size;

	let count = 0;
	const missing = urls.length - local.size;
	body = body.replace(IMG_RE, (match, alt, url) => {
		count++;
		const src = local.get(url) ?? url;
		const text = !alt || alt.toLowerCase() === 'image' ? `${entry.title} 圖 ${count}` : alt;
		return `![${text.replace(/[[\]]/g, '')}](${src})`;
	});

	const fm = [
		'---',
		`title: ${yaml(entry.title)}`,
		`description: ${yaml(entry.description)}`,
		`topic: ${entry.topic}`,
		`status: ${entry.status}`,
		`tags: ${yaml(entry.tags ?? [])}`,
		entry.featured ? 'featured: true' : null,
		'source: hackmd',
		missing > 0 ? `draft: true # 有 ${missing} 張圖片下載失敗，修好後重新匯入就會自動上線` : null,
		'---',
		'',
	]
		.filter((l) => l !== null)
		.join('\n');

	await writeFile(path.join(notesDir, `${entry.slug}.md`), fm + body.trimEnd() + '\n', 'utf8');
	console.log(`${missing ? '⏸' : '✔'} ${entry.slug}（${local.size}/${urls.length} 張圖片）${missing ? ' → 先設為草稿不上線' : ''}`);
}

console.log(`\n完成：${manifest.length} 篇筆記、${totalImages} 張圖片`);
if (failures.length) {
	console.warn(`\n⚠ ${failures.length} 張圖片下載失敗（保留原始連結）：`);
	failures.forEach((f) => console.warn('  ' + f));
	console.warn('\n提示：HTTP 403 代表圖片屬於私人筆記。把該篇 HackMD 筆記的閱讀權限改成「所有人」後重新執行即可。');
	process.exitCode = 1;
}

// Side Projects 與實驗作品資料（有新專案直接加到陣列裡即可）

export interface ProjectItem {
	title: string;
	tagline: string;
	description: string;
	date: string;
	tags: string[];
	github?: string;
	demo?: string;
	noteHref?: string;
	accent: 'forest' | 'amber' | 'sage';
}

export const projects: ProjectItem[] = [
	{
		title: 'M365 Copilot & AI 推廣情報看板',
		tagline: '自動追蹤四大 AI 廠商官方更新與繁中摘要看板',
		description:
			'專為 M365 Copilot 推廣單位打造的情報工具。透過 Python 與 GitHub Actions 每日自動抓取 Microsoft、OpenAI、Google Gemini 與 Anthropic Claude 共 13 個官方來源，搭配 Gemini API 產出台灣繁中重點摘要並依推廣價值排序。',
		date: '2026-12',
		tags: ['Python', 'Gemini API', 'GitHub Actions'],
		github: 'https://github.com/Boom17o/ai-release-tracker',
		demo: 'https://boom17o.github.io/ai-release-tracker/',
		accent: 'forest',
	},
];

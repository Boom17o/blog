// 全站共用設定

export const SITE_TITLE = 'Rita｜釋放記憶體';
export const SITE_DESCRIPTION =
	'Rita（Boom）的個人網站：從 Java 後端走到 AI 資安與 AI 治理，在這裡釋放記憶體，把學過的東西內化成養分。';

export const AUTHOR = 'Rita';
export const PEN_NAME = 'Boom';

export const LINKS = {
	medium: 'https://boomengineer.medium.com/',
	github: 'https://github.com/Boom17o',
	linkedin: 'https://www.linkedin.com/in/rita-li-6b16621b8',
};

export const TOPIC_KEYS = ['essay', 'ai', 'ai-governance', 'security', 'dev'] as const;
export type TopicKey = (typeof TOPIC_KEYS)[number];

export const TOPICS: Record<TopicKey, { label: string; icon: string; desc: string }> = {
	essay: {
		label: '觀點與心得',
		icon: '✍️',
		desc: 'AI 觀察、讀書筆記與一路走來的思考',
	},
	ai: {
		label: 'AI 與機器學習',
		icon: '🤖',
		desc: '機器學習、生成式 AI、大型語言模型的課程與實作筆記',
	},
	'ai-governance': {
		label: 'AI 安全與治理',
		icon: '🛡️',
		desc: '可信任 AI、AI 風險管理、衝擊評估與隱私保護',
	},
	security: {
		label: '資訊安全',
		icon: '🔐',
		desc: '資安基礎、網路安全、證照準備與零信任',
	},
	dev: {
		label: '後端與開發工具',
		icon: '☕',
		desc: 'Java 生態系、建置工具與版本控制',
	},
};

export const STATUS_KEYS = ['seedling', 'budding', 'evergreen'] as const;
export type StatusKey = (typeof STATUS_KEYS)[number];

export const STATUSES: Record<StatusKey, { label: string; icon: string; desc: string }> = {
	seedling: { label: '草稿', icon: '🌱', desc: '剛記下來的原始筆記' },
	budding: { label: '整理中', icon: '🌿', desc: '有結構，持續補充中' },
	evergreen: { label: '已內化', icon: '🌳', desc: '完整、消化過的筆記' },
};

/** 中文大約每分鐘 400 字 */
export function readingMinutes(text = ''): number {
	return Math.max(1, Math.round(text.replace(/!\[[^\]]*\]\([^)]*\)/g, '').length / 400));
}

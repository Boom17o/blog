// 旅程時間軸：想新增或修改，直接改這個檔案就好
// kind 決定時間軸節點的顏色：dev（開發）、security（資安）、ai（AI）、life（里程碑）

export interface JourneyItem {
	date: string;
	title: string;
	desc: string;
	kind: 'dev' | 'security' | 'ai' | 'life';
	link?: { href: string; label: string };
}

export const journey: JourneyItem[] = [
	{
		date: '2026.12',
		title: '個人網站上線 🎉',
		desc: '把散落在 Medium 和 HackMD 的文章與筆記搬回自己家，開始經營這座數位花園。',
		kind: 'life',
	},
	{
		date: '2026.11',
		title: '在金融業推廣 AI Copilot',
		desc: '擔任金融業 Copilot 推廣窗口，從第一線的視角，重新思考碩士時期研究過的 AI 風險。',
		kind: 'ai',
	},
	{
		date: '2026.06',
		title: '考取 iPas AI 應用規劃師，開始寫 AI 筆記',
		desc: '在老師建議下報考，從問題函數化一路整理到機器學習演算法，也正式開啟 AI 筆記。',
		kind: 'ai',
		link: { href: '/notes/ipas-ai-application-planner/', label: '看考照筆記' },
	},
	{
		date: '碩士期間',
		title: '研究 AI 資安衝擊評鑑',
		desc: '以 ALTAI、ISO 42005 為基礎研究 AI 衝擊評估，涵蓋公平性、重新識別風險與 SHAP 可解釋性。',
		kind: 'security',
		link: { href: '/notes/ai-impact-assessment/', label: '看論文筆記' },
	},
	{
		date: '2024.09',
		title: '修習林軒田教授機器學習課程',
		desc: '113-1 學期修習 ML Foundations 與 ML Techniques，打下機器學習的理論基礎。',
		kind: 'ai',
	},
	{
		date: '2024.02',
		title: '修習「人工智慧跨域資安之應用」',
		desc: '112-2 學期的碩士課程，從資安 CIA、封包分析開始，把 AI 和資安接在一起。',
		kind: 'security',
		link: { href: '/notes/ai-cross-domain-security/', label: '看課堂筆記' },
	},
	{
		date: '2020.09',
		title: '開始學 Java',
		desc: '從 Java 基礎和練習題起步，之後接觸 Spring Boot、Maven、PL/SQL 與 Git，也開始在 HackMD 寫程式筆記。',
		kind: 'dev',
		link: { href: '/notes/maven-notes/', label: '看 Maven 筆記' },
	},
];

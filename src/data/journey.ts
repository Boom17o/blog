// 旅程時間軸：想新增或修改，直接改這個檔案就好
// kind 決定時間軸節點的顏色：dev（開發）、security（資安）、ai（AI）、life（里程碑）

export interface JourneyItem {
	date: string;
	title: string;
	desc: string;
	highlights?: string[];
	kind: 'dev' | 'security' | 'ai' | 'life';
	link?: { href: string; label: string; external?: boolean };
}

export const journey: JourneyItem[] = [
	{
		date: '2026.12',
		title: '個人網站上線 🎉',
		desc: '把散落在 Medium 和 HackMD 的文章與筆記搬回自己家，開始經營這座數位花園。',
		kind: 'life',
	},
	{
		date: '2026.09.14',
		title: '考取 AI-901 認證',
		desc: '強化 負責任 AI（Responsible AI） 風險判斷，並具備運用 Microsoft Foundry 部署模型、建立基礎 AI Agent 及串接 API/Python SDK 之能力。',
		kind: 'ai',
	},
	{
		date: '2025.10 – 現在',
		title: '富邦金控',
		desc: '在金融業擔任 AI Copilot 推廣窗口，陪同事把 AI 用進日常工作，同時負責系統維運。',
		highlights: [
			'AI Copilot 推廣窗口，協助同事將 AI 融入日常工作流程',
			'維運 Splunk 系統，熟悉 Linux 環境',
		],
		kind: 'ai',
	},
	{
		date: '2025.07.25',
		title: '考取 iPas AI 應用規劃師',
		desc: '從問題函數化一路整理到機器學習演算法，也正式開始記錄自己的 AI 筆記。',
		kind: 'ai',
		link: { href: '/notes/ipas-ai-application-planner/', label: '看考照筆記' },
	},
	{
		date: '2023.09 – 2025.08',
		title: '國立臺北科技大學 資訊與財金管理系（碩士）',
		desc: '主要研究資訊安全，碩士論文探討人工智慧系統的衝擊評鑑。',
		highlights: [
			'論文：《人工智慧系統衝擊評鑑之研究》',
			'上林軒田教授的機器學習課（ML Foundations / ML Techniques）',
			'在「人工智慧跨域資安之應用」課堂上，從資安 CIA、封包分析一路做到網路攻防，把 AI 和資安實務串在一起',
		],
		kind: 'security',
	},
	{
		date: '2023.12.31',
		title: '考取 iPas 資訊安全工程師（初級）',
		desc: '在碩士期間取得資安初級證照，整理管理與技術兩科的重點筆記。',
		kind: 'security',
	},
	{
		date: '2020.12 – 2023.08',
		title: '台灣大哥大｜全端開發與系統維運',
		desc: '維運管理報表系統並開發內部簽核系統，累積 2 年以上 Java 全端開發及維運經驗。',
		highlights: [
			'熟悉 Java（Spring、Hibernate）與 PL/SQL 開發',
			'實作從無到有的 Java Web 系統（結合 ERP）',
			'首次導入敏捷式（Agile）開發：需求訪談、撰寫規格文件、開發建置',
			'專案期間自學 Figma、Bootstrap，提升與使用者的溝通效率',
		],
		kind: 'dev',
		link: { href: '/notes/maven-notes/', label: '看 Maven 筆記' },
	},
];

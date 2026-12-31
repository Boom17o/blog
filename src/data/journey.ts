// 簡要時間軸（首頁用）＋ 完整履歷資料（履歷頁用）

export interface BriefItem {
	period: string;
	label: string;
	text: string;
}

export interface ExperienceItem {
	period: string;
	company: string;
	role: string;
	summary: string;
	highlights: string[];
	link?: { href: string; label: string };
}

export interface EducationItem {
	period: string;
	school: string;
	dept: string;
	thesis?: string;
	highlights: string[];
}

export interface CertItem {
	date: string;
	name: string;
	note?: string;
	link?: { href: string; label: string };
}

/** 首頁「簡要時間軸」 */
export const briefTimeline: BriefItem[] = [
	{
		period: '2020–2023',
		label: '全端工程師',
		text: '做 Java 開發與系統維運，從無到有寫系統，也開始養成寫筆記的習慣。',
	},
	{
		period: '2023–2025',
		label: '重返校園念碩士',
		text: '研究 AI 資安衝擊評鑑，陸續取得 iPas 資安初級與 AI 應用規劃師證照。',
	},
	{
		period: '2025–現在',
		label: '金融業 AI 推廣與維運',
		text: '陪同事把 AI 用進日常工作，同時維運 Splunk 與 Linux 系統，持續寫筆記記錄學習。',
	},
];

/** 履歷：工作經歷 */
export const experience: ExperienceItem[] = [
	{
		period: '2025.10 – 現在',
		company: '富邦金控',
		role: 'AI Copilot 推廣窗口／系統維運',
		summary: '站在金融業導入 AI 的第一線，協助同事把工具真正用進日常工作，同時負責監控系統維運。',
		highlights: [
			'擔任 AI Copilot 推廣窗口，協助同仁將 AI 融入日常工作流程',
			'維運 Splunk 系統，熟悉 Linux 環境',
		],
	},
	{
		period: '2020.12 – 2023.08',
		company: '台灣大哥大',
		role: '全端工程師',
		summary: '維運管理報表系統並開發內部簽核系統，累積 2 年以上 Java 全端開發及維運經驗。',
		highlights: [
			'熟悉 Java（Spring、Hibernate）與 PL/SQL 開發',
			'實作從無到有的 Java Web 系統（結合 ERP）',
			'首次導入敏捷式（Agile）開發：需求訪談、撰寫規格文件、開發建置',
			'專案期間自學 Figma、Bootstrap，提升與使用者的溝通效率',
		],
		link: { href: '/notes/maven-notes/', label: '看相關筆記：Maven' },
	},
];

/** 履歷：學歷與研究 */
export const education: EducationItem[] = [
	{
		period: '2023.09 – 2025.08',
		school: '國立臺北科技大學',
		dept: '資訊與財金管理系（碩士）',
		thesis: '人工智慧系統衝擊評鑑之研究',
		highlights: [
			'主要研究資訊安全與 AI 風險評估',
			'上林軒田教授的機器學習課（ML Foundations / ML Techniques）',
			'在「人工智慧跨域資安之應用」課堂上，從資安 CIA、封包分析一路做到網路攻防，把 AI 和資安實務串在一起',
		],
	},
];

/** 履歷：專業證照 */
export const certifications: CertItem[] = [
	{
		date: '2026.09.14',
		name: 'Microsoft AI-901',
		note: 'AI 基礎認證，進一步系統化補強 AI 應用與架構知識',
	},
	{
		date: '2025.07.25',
		name: 'iPas AI 應用規劃師',
		note: '從問題函數化一路整理到機器學習演算法',
		link: { href: '/notes/ipas-ai-application-planner/', label: '看考照筆記' },
	},
	{
		date: '2023.12.31',
		name: 'iPas 資訊安全工程師（初級）',
		note: '整理資訊安全管理與技術兩科重點',
	},
];

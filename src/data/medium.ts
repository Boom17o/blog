// 還沒搬到網站上的 Medium 文章（搬完後就可以從這裡刪掉）
import { LINKS } from '../consts';

export interface MediumPost {
	title: string;
	description: string;
	pubDate: Date;
	url: string;
	category: '觀點' | '心得' | '教學';
}

export const mediumPosts: MediumPost[] = [
	{
		title: '「萬一AI亂講話怎麼辦」— 從金融業Copilot推廣窗口視角，重讀前年研究過的 AI 風險',
		description: '站在金融業推廣 AI 的第一線，回頭重讀碩士時期研究過的 AI 風險。',
		pubDate: new Date('2026-11-17'),
		url: LINKS.medium,
		category: '觀點',
	},
	{
		title: '高中看不懂，出社會重讀卻深深共鳴：《一年計畫，十年對話》讀書筆記',
		description: '今年我「只要」完成十件事——從高中買下到出社會重讀的目標設定筆記。',
		pubDate: new Date('2026-10-01'),
		url: LINKS.medium,
		category: '心得',
	},
	{
		title: '【考照筆記】考取「iPas AI 應用規劃師」證照的必修課：從問題函數化到演算法核心解析',
		description: '碩士念資安、研究 AI 資安衝擊評鑑，在老師建議下報考 iPas AI 應用規劃師的準備心得。',
		pubDate: new Date('2026-06-07'),
		url: LINKS.medium,
		category: '教學',
	},
];

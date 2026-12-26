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
		url: 'https://boomengineer.medium.com/%E8%90%AC%E4%B8%80ai%E4%BA%82%E8%AC%9B%E8%A9%B1%E6%80%8E%E9%BA%BC%E8%BE%A6-%E5%BE%9E%E9%87%91%E8%9E%8D%E6%A5%ADcopilot%E6%8E%A8%E5%BB%A3%E7%AA%97%E5%8F%A3%E8%A6%96%E8%A7%92-%E9%87%8D%E8%AE%80%E5%89%8D%E5%B9%B4%E7%A0%94%E7%A9%B6%E9%81%8E%E7%9A%84-ai-%E9%A2%A8%E9%9A%AA-e826546ed862',
		category: '觀點',
	},
	{
		title: '高中看不懂，出社會重讀卻深深共鳴：《一年計畫，十年對話》讀書筆記',
		description: '今年我「只要」完成十件事——從高中買下到出社會重讀的目標設定筆記。',
		pubDate: new Date('2026-10-01'),
		url: 'https://boomengineer.medium.com/%E9%AB%98%E4%B8%AD%E7%9C%8B%E4%B8%8D%E6%87%82-%E5%87%BA%E7%A4%BE%E6%9C%83%E9%87%8D%E8%AE%80%E5%8D%BB%E6%B7%B1%E6%B7%B1%E5%85%B1%E9%B3%B4-%E4%B8%80%E5%B9%B4%E8%A8%88%E7%95%AB-%E5%8D%81%E5%B9%B4%E5%B0%8D%E8%A9%B1-%E8%AE%80%E6%9B%B8%E7%AD%86%E8%A8%98-90424f1aaf47',
		category: '心得',
	},
	{
		title: '【考照筆記】考取「iPas AI 應用規劃師」證照的必修課：從問題函數化到演算法核心解析',
		description: '碩士念資安、研究 AI 資安衝擊評鑑，在老師建議下報考 iPas AI 應用規劃師的準備心得。',
		pubDate: new Date('2026-06-07'),
		url: 'https://boomengineer.medium.com/%E8%80%83%E7%85%A7%E7%AD%86%E8%A8%98-%E8%80%83%E5%8F%96-ipas-ai-%E6%87%89%E7%94%A8%E8%A6%8F%E5%8A%83%E5%B8%AB-%E8%AD%89%E7%85%A7%E7%9A%84%E5%BF%85%E4%BF%AE-%E8%AA%B2-%E5%BE%9E%E5%95%8F%E9%A1%8C%E5%87%BD%E6%95%B8%E5%8C%96%E5%88%B0%E6%BC%94%E7%AE%97%E6%B3%95%E6%A0%B8%E5%BF%83%E8%A7%A3%E6%9E%90-6aacbae9dec3',
		category: '心得',
	},
];

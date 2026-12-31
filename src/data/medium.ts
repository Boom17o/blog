// 全部 Medium 文章已搬入 src/content/notes/（此陣列保留供未來臨時外連使用）
export interface MediumPost {
	title: string;
	description: string;
	pubDate: Date;
	url: string;
	category: '觀點' | '心得' | '教學';
}

export const mediumPosts: MediumPost[] = [];

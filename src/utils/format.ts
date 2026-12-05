/**
 * 格式化工具函数
 */

/**
 * 格式化数字，使用 k、M 等单位
 */
export const formatNumber = (num: number): string => {
	if (num >= 1000000) {
		return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
	}
	if (num >= 1000) {
		return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
	}
	return num.toString();
};

/**
 * 规范化外部数据源文本，去除括号以保持界面文风一致
 */
export const normalizeDisplayText = (text: string): string => {
	return text
		.replace(/^([a-zA-Z]+)[（(]([^）)]+)[）)]:\s*/g, "$1 · $2: ")
		.replace(/[（(]\s*([^）)]+?)\s*[）)]/g, " $1")
		.replace(/[（）()]/g, "")
		.replace(/\s{2,}/g, " ")
		.trim();
};

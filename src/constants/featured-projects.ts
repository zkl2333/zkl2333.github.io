import type {
	DrawerToolItem,
	ScriptableProject,
	SevoProject,
	ZhengdianProject,
} from "../types/project";

/**
 * 展位 A：整点
 */
export const zhengdianProject: ZhengdianProject = {
	repoName: "zhengdian",
	name: "整点",
	kind: "双端 App",
	tagline: "把吃过的好东西，都贴进小本子",
	description:
		"拍下一餐，自动按时间与地点归档。数据存于手机本地与个人 iCloud，离线可用、无需注册账号。",
	icon: {
		light: "projects/zhengdian-icon-light.webp",
		dark: "projects/zhengdian-icon-dark.webp",
	},
	highlights: [
		{
			icon: "sparkles",
			text: "离线自动抠图生成美食手账贴纸",
		},
		{
			icon: "cup",
			text: "000–999 奶茶与咖啡杯贴编号收集墙",
		},
		{
			icon: "map",
			text: "贴纸月历与城市足迹地图多维回看",
		},
	],
	stack: [
		{ label: "SwiftUI", dotColor: "#A78BFA" },
		{ label: "Compose", dotColor: "#F59E0B" },
		{ label: "iCloud", dotColor: "#38BDF8" },
	],
	homepage: "https://zhengdian.zkl2333.com/",
	gallery: [
		{
			id: "feed",
			label: "食记",
			src: "projects/zhengdian-feed.webp",
			alt: "整点食记贴纸流实机界面",
		},
		{
			id: "calendar",
			label: "日历",
			src: "projects/zhengdian-calendar.webp",
			alt: "整点贴纸月历实机界面",
		},
		{
			id: "map",
			label: "足迹",
			src: "projects/zhengdian-map.webp",
			alt: "整点城市足迹地图实机界面",
		},
		{
			id: "cupwall",
			label: "杯贴墙",
			src: "projects/zhengdian-cupwall.webp",
			alt: "整点杯贴墙实机界面",
		},
	],
};

/**
 * 展位 B：Scriptable Widgets
 */
export const scriptableProject: ScriptableProject = {
	repoName: "scriptable",
	name: "Scriptable Widgets",
	subtitle: "iOS 主屏幕单文件小组件合集",
	description:
		"为 iPhone 与 iPad 主屏幕打磨的轻量桌面组件合集，单文件零依赖，首次安装后支持主屏自动更新。",
	icon: "projects/scriptable-icon.svg",
	previewUrl: "https://www.zkl2333.com/scriptable/preview/",
	repoUrl: "https://github.com/zkl2333/scriptable",
	miniCards: [
		{
			title: "一言",
			tag: "日常摘录",
			text: "慢一点，也是在向前走。",
		},
		{
			title: "下班助手",
			tag: "节假日感知",
			text: "自动识别调休与收工倒计时",
		},
	],
	stack: [
		{ label: "JavaScript", dotColor: "#EAB308" },
		{ label: "Scriptable", dotColor: "#34D399" },
		{ label: "iOS Widget", dotColor: "#38BDF8" },
	],
};

/**
 * 展位 C：Sevo
 */
export const sevoProject: SevoProject = {
	repoName: "sevo",
	name: "Sevo",
	subtitle: "本地优先的 AI 经验知识库",
	description:
		"增量扫描多端编码会话，将排障根因与工程约定沉淀为可全文检索的 Markdown 知识库，并通过 MCP 按需召回。",
	icon: "projects/sevo-icon.webp",
	homepage: "https://www.zkl2333.com/sevo/",
	repoUrl: "https://github.com/zkl2333/sevo",
	indexLabel: "~/.sevo · FTS5 笔记索引",
	statusLabel: "MCP 已就绪",
	notes: [
		{
			tag: "置顶",
			title: "无头浏览器截图与钥匙串环境约定",
			summary: "适用场景：macOS 隔离环境自动化视觉验收",
		},
		{
			tag: "置顶",
			title: "前端站点本地构建与静态产物校验",
			summary: "适用场景：博客与个人主页改动提交前检查",
		},
	],
	stack: [
		{ label: "Tauri 2", dotColor: "#FB923C" },
		{ label: "Rust", dotColor: "#D46B27" },
		{ label: "React", dotColor: "#38BDF8" },
		{ label: "SQLite FTS5", dotColor: "#5E7D58" },
	],
};

/**
 * 展位 D：开发者工具与手册
 */
export const drawerTools: DrawerToolItem[] = [
	{
		repoName: "edgedrop",
		name: "EdgeDrop",
		tag: "Workers + R2",
		icon: "projects/edgedrop-icon.svg",
		repoUrl: "https://github.com/zkl2333/edgedrop",
		description:
			"自托管在 Cloudflare Workers 与 R2 上的零密钥静态发布器，通过 CLI、Skill 或 Remote MCP 一键生成临时预览短链。",
	},
	{
		repoName: "screeps-assistant",
		name: "Screeps Assistant",
		tag: "CLI · MCP",
		icon: "projects/screeps-icon.svg",
		repoUrl: "https://github.com/zkl2333/screeps-assistant",
		description:
			"跨正式服、PTR、赛季服与私服的命令行与本地 Stdio MCP 工具，支持外部只读查询、表达式执行与零额度库存盘点。",
	},
	{
		repoName: "bot-playbook",
		name: "Bot Playbook",
		tag: "Agent Ops",
		icon: "projects/playbook-icon.svg",
		repoUrl: "https://github.com/zkl2333/bot-playbook",
		description:
			"面向多设备与长期自治 Bot 的共享偏好库，沉淀模型档位分派策略与主控异步拆单、独立复核实战规范。",
	},
];

/**
 * 精选项目仓库名集合（全小写，用于与 GitHub 自动同步项目去重）
 */
export const FEATURED_REPO_NAMES: ReadonlySet<string> = new Set([
	zhengdianProject.repoName.toLowerCase(),
	sevoProject.repoName.toLowerCase(),
	scriptableProject.repoName.toLowerCase(),
	...drawerTools.map((tool) => tool.repoName.toLowerCase()),
]);

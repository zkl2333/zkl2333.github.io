/**
 * 精选项目结构化类型定义
 */

export interface TechStackItem {
	label: string;
	dotColor: string;
}

export interface ProjectIcon {
	light: string;
	dark?: string;
}

export interface ProjectGallerySlide {
	id: string;
	label: string;
	src: string;
	alt: string;
}

export interface ZhengdianHighlight {
	icon: "sparkles" | "cup" | "map";
	text: string;
}

export interface ZhengdianProject {
	repoName: string;
	name: string;
	kind: string;
	tagline: string;
	description: string;
	icon: ProjectIcon;
	highlights: ZhengdianHighlight[];
	stack: TechStackItem[];
	homepage: string;
	gallery: ProjectGallerySlide[];
}

export interface ScriptableMiniCard {
	title: string;
	tag: string;
	text: string;
}

export interface ScriptableProject {
	repoName: string;
	name: string;
	subtitle: string;
	description: string;
	icon: string;
	previewUrl: string;
	repoUrl: string;
	miniCards: ScriptableMiniCard[];
	stack: TechStackItem[];
}

export interface SevoNoteEntry {
	tag: string;
	title: string;
	summary: string;
}

export interface SevoProject {
	repoName: string;
	name: string;
	subtitle: string;
	description: string;
	icon: string;
	homepage: string;
	repoUrl: string;
	indexLabel: string;
	statusLabel: string;
	notes: SevoNoteEntry[];
	stack: TechStackItem[];
}

export interface DrawerToolItem {
	repoName: string;
	name: string;
	tag: string;
	icon: string;
	repoUrl: string;
	description: string;
}

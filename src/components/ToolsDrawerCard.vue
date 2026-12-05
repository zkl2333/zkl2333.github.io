<script setup lang="ts">
import type { DrawerToolItem } from "@/types/project";

defineProps<{
	tools: DrawerToolItem[];
}>();

const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
	<article class="bento-card span-6 tools-drawer-card">
		<div class="card-top-bar">
			<div class="drawer-head-copy">
				<h3>开发者工具与手册</h3>
				<p class="app-subline">边缘发布、多服命令行工具与多智能体协同规范</p>
			</div>
			<span class="drawer-count mono">0{{ tools.length }} 项</span>
		</div>

		<div class="tool-drawer-list">
			<a
				v-for="tool in tools"
				:key="tool.repoName"
				class="drawer-row"
				:href="tool.repoUrl"
				target="_blank"
				rel="noopener noreferrer"
			>
				<img
					class="drawer-icon"
					:src="`${baseUrl}${tool.icon}`"
					:alt="`${tool.name} 图标`"
					width="38"
					height="38"
				/>
				<div class="drawer-meta">
					<div class="drawer-title-row">
						<h4>{{ tool.name }}</h4>
						<span class="drawer-tag mono">{{ tool.tag }}</span>
					</div>
					<p>{{ tool.description }}</p>
				</div>
				<span class="drawer-link-cue">
					<span>源码</span>
					<span class="arrow-glyph" aria-hidden="true">↗</span>
				</span>
			</a>
		</div>
	</article>
</template>

<style scoped>
.tools-drawer-card {
	display: flex;
	flex-direction: column;
	gap: 14px;
}

.card-top-bar {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12px;
}

.drawer-head-copy {
	min-width: 0;
}

.drawer-head-copy h3 {
	margin: 0;
	font-size: 17.5px;
	font-weight: 700;
	letter-spacing: -0.01em;
	line-height: 1.25;
	color: var(--ink);
}

.app-subline {
	margin: 2px 0 0;
	font-size: 12.5px;
	color: var(--ink-dim);
	line-height: 1.35;
}

.drawer-count {
	padding: 4px 10px;
	border-radius: 999px;
	background: var(--cell);
	font-size: 11.5px;
	font-weight: 700;
	color: var(--ink-dim);
	flex-shrink: 0;
	line-height: 1.2;
}

.tool-drawer-list {
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	flex: 1;
	border-radius: var(--radius-md);
	background: var(--cell);
	padding: 6px;
}

.drawer-row {
	display: flex;
	align-items: center;
	gap: 13px;
	padding: 12px;
	border-radius: 13px;
	transition:
		background-color 0.24s ease,
		transform 0.28s var(--ease-spring);
}

.drawer-row + .drawer-row {
	position: relative;
}

.drawer-row + .drawer-row::before {
	content: "";
	position: absolute;
	top: 0;
	left: 14px;
	right: 14px;
	border-top: 1px dashed var(--divider);
}

.drawer-row:hover {
	background: var(--card);
	transform: translateX(3px);
}

.drawer-row:hover::before,
.drawer-row:hover + .drawer-row::before {
	opacity: 0;
}

.drawer-icon {
	width: 38px;
	height: 38px;
	border-radius: 10px;
	flex-shrink: 0;
}

.drawer-meta {
	flex: 1;
	min-width: 0;
}

.drawer-title-row {
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}

.drawer-title-row h4 {
	margin: 0;
	font-size: 14.5px;
	font-weight: 700;
	line-height: 1.25;
	color: var(--ink);
}

.drawer-tag {
	padding: 1px 7px;
	border-radius: 999px;
	background: var(--accent-soft);
	color: var(--accent);
	font-size: 10.5px;
	font-weight: 700;
	line-height: 1.35;
}

.drawer-meta p {
	margin: 3px 0 0;
	font-size: 12.5px;
	line-height: 1.48;
	color: var(--ink-dim);
}

.drawer-link-cue {
	display: inline-flex;
	align-items: center;
	gap: 3px;
	font-size: 12px;
	font-weight: 600;
	color: var(--ink-dim);
	flex-shrink: 0;
	white-space: nowrap;
	transition: color 0.2s ease;
}

.drawer-row:hover .drawer-link-cue {
	color: var(--accent);
}

.drawer-row:hover .arrow-glyph {
	transform: translate(1.5px, -1.5px);
}
</style>

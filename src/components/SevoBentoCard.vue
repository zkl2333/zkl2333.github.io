<script setup lang="ts">
import type { SevoProject } from "@/types/project";

defineProps<{
	project: SevoProject;
}>();

const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
	<article class="bento-card span-6 sevo-card">
		<div class="card-top-bar">
			<div class="app-brand-compact">
				<img
					class="app-icon-sm"
					:src="`${baseUrl}${project.icon}`"
					alt="Sevo 图标"
					width="40"
					height="40"
				/>
				<div class="brand-copy">
					<h3>{{ project.name }}</h3>
					<p class="app-subline">{{ project.subtitle }}</p>
				</div>
			</div>
			<div class="mini-links">
				<a
					class="text-link"
					:href="project.homepage"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>主页</span>
					<span class="arrow-glyph" aria-hidden="true">↗</span>
				</a>
				<a
					class="text-link"
					:href="project.repoUrl"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>源码</span>
					<span class="arrow-glyph" aria-hidden="true">↗</span>
				</a>
			</div>
		</div>

		<p class="card-desc">{{ project.description }}</p>

		<div class="sevo-tray">
			<div class="sevo-tray-head">
				<span class="sevo-index-path mono">{{ project.indexLabel }}</span>
				<span class="mcp-ready-pill">
					<span class="mcp-ready-dot" aria-hidden="true"></span>
					<span>{{ project.statusLabel }}</span>
				</span>
			</div>

			<div class="sevo-note-list">
				<div v-for="note in project.notes" :key="note.title" class="sevo-note-card">
					<div class="sevo-note-top">
						<span class="sevo-pin-tag">{{ note.tag }}</span>
						<span class="sevo-note-title">{{ note.title }}</span>
					</div>
					<p class="sevo-note-summary">{{ note.summary }}</p>
				</div>
			</div>
		</div>

		<div class="stack-dots" aria-label="技术栈">
			<span v-for="tech in project.stack" :key="tech.label">
				<i :style="{ backgroundColor: tech.dotColor }" aria-hidden="true"></i>
				{{ tech.label }}
			</span>
		</div>
	</article>
</template>

<style scoped>
.sevo-card {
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

.app-brand-compact {
	display: flex;
	align-items: center;
	gap: 12px;
	min-width: 0;
}

.app-icon-sm {
	width: 40px;
	height: 40px;
	border-radius: 12px;
	object-fit: cover;
	flex-shrink: 0;
	box-shadow: 0 4px 10px var(--shadow-soft);
}

.brand-copy {
	min-width: 0;
}

.brand-copy h3 {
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

.mini-links {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	flex-shrink: 0;
	padding-top: 2px;
	white-space: nowrap;
}

.text-link {
	display: inline-flex;
	align-items: center;
	gap: 3px;
	font-size: 12.5px;
	font-weight: 600;
	color: var(--ink-dim);
	transition: color 0.2s ease;
}

.text-link:hover {
	color: var(--accent);
}

.text-link:hover .arrow-glyph {
	transform: translate(1.5px, -1.5px);
}

.card-desc {
	margin: 0;
	font-size: 13.5px;
	line-height: 1.62;
	color: var(--ink-dim);
}

.sevo-tray {
	padding: 13px;
	border-radius: var(--radius-md);
	background: var(--cell);
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.sevo-tray-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	flex-wrap: wrap;
}

.sevo-index-path {
	font-size: 11.5px;
	color: var(--ink-dim);
	line-height: 1.2;
}

.mcp-ready-pill {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 3px 9px;
	border-radius: 999px;
	background: var(--status-ok-soft);
	color: var(--status-ok);
	font-size: 11px;
	font-weight: 650;
	line-height: 1.2;
	flex-shrink: 0;
}

.mcp-ready-dot {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: var(--status-ok);
}

.sevo-note-list {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.sevo-note-card {
	padding: 11px 13px;
	border-radius: 13px;
	background: var(--card);
	box-shadow: 0 3px 10px var(--shadow-soft);
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.sevo-note-top {
	display: flex;
	align-items: center;
	gap: 8px;
	min-width: 0;
}

.sevo-pin-tag {
	flex-shrink: 0;
	padding: 1px 7px;
	border-radius: 999px;
	background: var(--accent-soft);
	color: var(--accent);
	font-size: 10.5px;
	font-weight: 700;
	line-height: 1.35;
}

.sevo-note-title {
	font-size: 13px;
	font-weight: 650;
	color: var(--ink);
	line-height: 1.35;
	min-width: 0;
}

.sevo-note-summary {
	margin: 0;
	font-size: 12px;
	line-height: 1.45;
	color: var(--ink-dim);
}

.stack-dots {
	display: inline-flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px 12px;
	font-size: 12px;
	color: var(--ink-dim);
	margin-top: auto;
}

.stack-dots span {
	display: inline-flex;
	align-items: center;
	gap: 5px;
	line-height: 1.2;
}

.stack-dots i {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	display: block;
}
</style>

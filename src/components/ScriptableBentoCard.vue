<script setup lang="ts">
import { ref, onMounted } from "vue";
import type { ScriptableProject } from "@/types/project";

defineProps<{
	project: ScriptableProject;
}>();

const baseUrl = import.meta.env.BASE_URL;

interface ProgressItem {
	label: string;
	percent: string;
	width: string;
	color: string;
}

const dateText = ref("12月5日 周六");
const progressItems = ref<ProgressItem[]>([
	{ label: "今日已过", percent: "71.8%", width: "71.8%", color: "var(--accent)" },
	{ label: "本周已过", percent: "81.7%", width: "81.7%", color: "var(--sage)" },
	{ label: "本月已过", percent: "15.2%", width: "15.2%", color: "var(--mustard)" },
	{ label: "今年已过", percent: "92.8%", width: "92.8%", color: "var(--plum)" },
]);

const computeTimeSnapshot = () => {
	const now = new Date();
	const weekNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
	dateText.value = `${now.getMonth() + 1}月${now.getDate()}日 ${weekNames[now.getDay()]}`;

	const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const dayPct = ((now.getTime() - startOfDay.getTime()) / 86400000) * 100;

	const dayOfWeek = (now.getDay() + 6) % 7;
	const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
	const weekPct = ((now.getTime() - startOfWeek.getTime()) / (7 * 86400000)) * 100;

	const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
	const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
	const monthPct =
		((now.getTime() - startOfMonth.getTime()) / (nextMonth.getTime() - startOfMonth.getTime())) * 100;

	const startOfYear = new Date(now.getFullYear(), 0, 1);
	const nextYear = new Date(now.getFullYear() + 1, 0, 1);
	const yearPct =
		((now.getTime() - startOfYear.getTime()) / (nextYear.getTime() - startOfYear.getTime())) * 100;

	const fmt = (val: number) => `${Math.min(100, Math.max(0, val)).toFixed(1)}%`;

	progressItems.value = [
		{ label: "今日已过", percent: fmt(dayPct), width: fmt(dayPct), color: "var(--accent)" },
		{ label: "本周已过", percent: fmt(weekPct), width: fmt(weekPct), color: "var(--sage)" },
		{ label: "本月已过", percent: fmt(monthPct), width: fmt(monthPct), color: "var(--mustard)" },
		{ label: "今年已过", percent: fmt(yearPct), width: fmt(yearPct), color: "var(--plum)" },
	];
};

onMounted(() => {
	computeTimeSnapshot();
});
</script>

<template>
	<article class="bento-card span-5 scriptable-card">
		<div class="card-top-bar">
			<div class="app-brand-compact">
				<img
					class="app-icon-sm"
					:src="`${baseUrl}${project.icon}`"
					alt="Scriptable Widgets 图标"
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
					:href="project.previewUrl"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>预览</span>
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

		<div class="widget-tray">
			<div class="time-widget-card">
				<div class="widget-head-row">
					<span class="widget-title">时间进度</span>
					<span class="widget-date mono">{{ dateText }}</span>
				</div>

				<div class="progress-grid">
					<div v-for="item in progressItems" :key="item.label" class="prog-item">
						<div class="prog-label">
							<span>{{ item.label }}</span>
							<strong class="mono">{{ item.percent }}</strong>
						</div>
						<div class="prog-track">
							<div
								class="prog-fill"
								:style="{ width: item.width, backgroundColor: item.color }"
							></div>
						</div>
					</div>
				</div>
			</div>

			<div class="mini-widget-row">
				<div v-for="card in project.miniCards" :key="card.title" class="mini-widget-card">
					<div class="mini-widget-head">
						<span class="mini-widget-title">{{ card.title }}</span>
						<span class="mini-widget-tag">{{ card.tag }}</span>
					</div>
					<p class="mini-widget-text">{{ card.text }}</p>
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
.scriptable-card {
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
	border-radius: 11px;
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

.widget-tray {
	display: flex;
	flex-direction: column;
	gap: 10px;
	padding: 12px;
	border-radius: var(--radius-md);
	background: var(--cell);
}

.time-widget-card {
	padding: 12px 13px;
	border-radius: 13px;
	background: var(--card);
	box-shadow: 0 3px 10px var(--shadow-soft);
}

.widget-head-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	margin-bottom: 10px;
}

.widget-title {
	font-size: 12.5px;
	font-weight: 700;
	color: var(--ink);
	line-height: 1.2;
}

.widget-date {
	font-size: 11.5px;
	color: var(--ink-dim);
	line-height: 1.2;
}

.progress-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 9px 14px;
}

.prog-item {
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.prog-label {
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 11.5px;
	color: var(--ink-dim);
	line-height: 1.2;
}

.prog-label strong {
	font-size: 11px;
	font-weight: 650;
	color: var(--ink);
}

.prog-track {
	height: 6px;
	border-radius: 999px;
	background: var(--prog-track);
	overflow: hidden;
}

.prog-fill {
	height: 100%;
	border-radius: 999px;
}

.mini-widget-row {
	display: grid;
	grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
	gap: 10px;
}

.mini-widget-card {
	padding: 10px 11px;
	border-radius: 13px;
	background: var(--card);
	box-shadow: 0 3px 10px var(--shadow-soft);
	display: flex;
	flex-direction: column;
	gap: 5px;
	min-width: 0;
}

.mini-widget-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 6px;
}

.mini-widget-title {
	font-size: 12px;
	font-weight: 700;
	color: var(--ink);
	line-height: 1.2;
}

.mini-widget-tag {
	padding: 1px 6px;
	border-radius: 999px;
	background: var(--accent-soft);
	color: var(--accent);
	font-size: 10.5px;
	font-weight: 600;
	line-height: 1.3;
	white-space: nowrap;
}

.mini-widget-text {
	margin: 0;
	font-size: 11px;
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

@media (max-width: 440px) {
	.mini-widget-row {
		grid-template-columns: 1fr;
	}
}
</style>

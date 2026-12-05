<script setup lang="ts">
import {
	drawerTools,
	scriptableProject,
	sevoProject,
	zhengdianProject,
} from "@/constants/featured-projects";
import ZhengdianBentoCard from "@/components/ZhengdianBentoCard.vue";
import ScriptableBentoCard from "@/components/ScriptableBentoCard.vue";
import SevoBentoCard from "@/components/SevoBentoCard.vue";
import ToolsDrawerCard from "@/components/ToolsDrawerCard.vue";
</script>

<template>
	<section class="projects-section" aria-labelledby="projects-heading">
		<div class="section-header">
			<h2 class="section-title" id="projects-heading">我的项目</h2>
			<p class="section-subtitle">平时自己也在用的应用、桌面工作台与小工具</p>
		</div>

		<div class="bento-grid">
			<ZhengdianBentoCard :project="zhengdianProject" />
			<ScriptableBentoCard :project="scriptableProject" />
			<SevoBentoCard :project="sevoProject" />
			<ToolsDrawerCard :tools="drawerTools" />
		</div>
	</section>
</template>

<style scoped>
.projects-section {
	margin-bottom: clamp(44px, 6vw, 68px);
}

.section-header {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	justify-content: space-between;
	gap: 8px 16px;
	margin-bottom: 18px;
}

.section-title {
	margin: 0;
	font-size: 21px;
	font-weight: 720;
	letter-spacing: -0.02em;
	line-height: 1.25;
	color: var(--ink);
}

.section-subtitle {
	margin: 0;
	font-size: 13.5px;
	color: var(--ink-dim);
	line-height: 1.4;
}

.bento-grid {
	display: grid;
	grid-template-columns: repeat(12, minmax(0, 1fr));
	gap: 20px;
}

.bento-grid :deep(.span-7) {
	grid-column: span 7;
}

.bento-grid :deep(.span-5) {
	grid-column: span 5;
}

.bento-grid :deep(.span-6) {
	grid-column: span 6;
}

@media (max-width: 980px) {
	.bento-grid {
		grid-template-columns: minmax(0, 1fr);
	}

	.bento-grid :deep(.span-7),
	.bento-grid :deep(.span-5),
	.bento-grid :deep(.span-6) {
		grid-column: 1 / -1;
	}
}
</style>

<script setup lang="ts">
import { ref } from "vue";
import type { ZhengdianProject } from "@/types/project";

const props = defineProps<{
	project: ZhengdianProject;
}>();

const baseUrl = import.meta.env.BASE_URL;
const activeIndex = ref(0);

const getSlideSlot = (index: number): "center" | "left" | "right" | "back" => {
	const total = props.project.gallery.length;
	if (index === activeIndex.value) return "center";
	if (index === (activeIndex.value - 1 + total) % total) return "left";
	if (index === (activeIndex.value + 1) % total) return "right";
	return "back";
};

const selectSlide = (index: number) => {
	activeIndex.value = index;
};
</script>

<template>
	<article class="bento-card span-7 zhengdian-card">
		<div class="zhengdian-layout">
			<div class="zhengdian-info">
				<div class="app-brand-row">
					<img
						class="app-icon-img"
						:class="{ 'theme-only-light': Boolean(project.icon.dark) }"
						:src="`${baseUrl}${project.icon.light}`"
						alt="整点图标"
						width="52"
						height="52"
					/>
					<img
						v-if="project.icon.dark"
						class="app-icon-img theme-only-dark"
						:src="`${baseUrl}${project.icon.dark}`"
						alt="整点图标"
						width="52"
						height="52"
					/>
					<div class="app-title-meta">
						<div class="app-name-row">
							<h3>{{ project.name }}</h3>
							<span class="kind-pill">{{ project.kind }}</span>
						</div>
						<p class="app-tagline">{{ project.tagline }}</p>
					</div>
				</div>

				<p class="card-desc">{{ project.description }}</p>

				<ul class="feature-list">
					<li v-for="item in project.highlights" :key="item.text">
						<svg
							v-if="item.icon === 'sparkles'"
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path
								d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
							/>
						</svg>
						<svg
							v-else-if="item.icon === 'cup'"
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M17 8h1a4 4 0 1 1 0 8h-1" />
							<path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
							<line x1="6" x2="6" y1="2" y2="4" />
							<line x1="10" x2="10" y1="2" y2="4" />
							<line x1="14" x2="14" y1="2" y2="4" />
						</svg>
						<svg
							v-else
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
							<line x1="9" x2="9" y1="3" y2="18" />
							<line x1="15" x2="15" y1="6" y2="21" />
						</svg>
						<span>{{ item.text }}</span>
					</li>
				</ul>

				<div class="card-cta-row">
					<a
						class="cta-btn-primary"
						:href="project.homepage"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span>访问官网</span>
						<span class="arrow-glyph" aria-hidden="true">↗</span>
					</a>

					<div class="stack-dots" aria-label="技术栈">
						<span v-for="tech in project.stack" :key="tech.label">
							<i :style="{ backgroundColor: tech.dotColor }" aria-hidden="true"></i>
							{{ tech.label }}
						</span>
					</div>
				</div>
			</div>

			<div class="zhengdian-stage">
				<div class="phone-fan" aria-live="polite">
					<button
						v-for="(slide, index) in project.gallery"
						:key="slide.id"
						type="button"
						class="device-shot"
						:data-slot="getSlideSlot(index)"
						:tabindex="getSlideSlot(index) === 'back' ? -1 : 0"
						:aria-hidden="getSlideSlot(index) === 'back' ? 'true' : undefined"
						:aria-label="`查看整点${slide.label}界面`"
						@click="selectSlide(index)"
					>
						<img
							:src="`${baseUrl}${slide.src}`"
							:alt="slide.alt"
							width="442"
							height="960"
						/>
					</button>
				</div>

				<div class="shot-pills" role="tablist" aria-label="切换整点实机界面">
					<button
						v-for="(slide, index) in project.gallery"
						:key="slide.id"
						type="button"
						class="shot-pill"
						:class="{ active: index === activeIndex }"
						role="tab"
						:aria-selected="index === activeIndex"
						@click="selectSlide(index)"
					>
						{{ slide.label }}
					</button>
				</div>
			</div>
		</div>
	</article>
</template>

<style scoped>
.zhengdian-layout {
	display: grid;
	grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
	gap: 20px;
	align-items: center;
	height: 100%;
}

.zhengdian-info {
	display: flex;
	flex-direction: column;
	min-width: 0;
}

.app-brand-row {
	display: flex;
	align-items: center;
	gap: 14px;
	margin-bottom: 14px;
}

.app-icon-img {
	width: 52px;
	height: 52px;
	border-radius: 14px;
	object-fit: cover;
	box-shadow: 0 6px 14px var(--shadow-card);
	flex-shrink: 0;
}

.app-title-meta {
	min-width: 0;
}

.app-name-row {
	display: flex;
	align-items: center;
	gap: 8px;
}

.app-name-row h3 {
	margin: 0;
	font-size: 20px;
	font-weight: 700;
	letter-spacing: -0.015em;
	line-height: 1.2;
	color: var(--ink);
}

.kind-pill {
	display: inline-flex;
	align-items: center;
	height: 22px;
	padding: 0 9px;
	border-radius: 999px;
	background: var(--cell);
	color: var(--ink-dim);
	font-size: 11.5px;
	font-weight: 600;
	line-height: 1;
}

.app-tagline {
	margin: 4px 0 0;
	font-size: 13.5px;
	font-weight: 600;
	color: var(--accent);
	line-height: 1.35;
}

.card-desc {
	margin: 0 0 14px;
	font-size: 13.5px;
	line-height: 1.68;
	color: var(--ink-dim);
}

.feature-list {
	list-style: none;
	margin: 0 0 18px;
	padding: 0;
	display: flex;
	flex-direction: column;
	gap: 9px;
}

.feature-list li {
	display: flex;
	align-items: center;
	gap: 9px;
	font-size: 13.5px;
	font-weight: 500;
	color: var(--ink);
	line-height: 1.45;
}

.feature-list li svg {
	color: var(--accent);
	flex-shrink: 0;
}

.card-cta-row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 12px 14px;
	margin-top: auto;
}

.cta-btn-primary {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 6px;
	height: 36px;
	padding: 0 16px;
	border-radius: 999px;
	background: var(--accent);
	color: var(--on-accent);
	font-size: 13px;
	font-weight: 600;
	box-shadow: 0 8px 18px -6px rgba(212, 107, 39, 0.45);
	transition:
		transform 0.28s var(--ease-spring),
		background-color 0.2s ease;
}

.cta-btn-primary:hover {
	background: var(--accent-hover);
	transform: translateY(-1.5px);
}

.cta-btn-primary:hover .arrow-glyph {
	transform: translate(2px, -2px);
}

.stack-dots {
	display: inline-flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px 10px;
	font-size: 12px;
	color: var(--ink-dim);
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

/* 无内框三机扇形展台 */
.zhengdian-stage {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 14px;
	min-width: 0;
}

.phone-fan {
	position: relative;
	width: 100%;
	height: 274px;
	display: flex;
	align-items: center;
	justify-content: center;
}

.device-shot {
	position: absolute;
	margin: 0;
	width: 124px;
	border-radius: 20px;
	overflow: hidden;
	box-shadow: 0 18px 34px -10px var(--shadow-deep);
	transition:
		transform 0.5s var(--ease-spring),
		opacity 0.4s ease;
	cursor: pointer;
}

.device-shot img {
	width: 100%;
	height: auto;
	display: block;
}

.device-shot[data-slot="center"] {
	z-index: 4;
	transform: translateX(0) translateY(-4px) scale(1.04) rotate(0deg);
	opacity: 1;
	cursor: default;
}

.device-shot[data-slot="left"] {
	z-index: 2;
	transform: translateX(-60px) translateY(14px) scale(0.85) rotate(-7deg);
	opacity: 0.92;
}

.device-shot[data-slot="left"]:hover {
	opacity: 1;
}

.device-shot[data-slot="right"] {
	z-index: 2;
	transform: translateX(60px) translateY(14px) scale(0.85) rotate(7deg);
	opacity: 0.92;
}

.device-shot[data-slot="right"]:hover {
	opacity: 1;
}

.device-shot[data-slot="back"] {
	z-index: 1;
	transform: translateX(0) translateY(18px) scale(0.74) rotate(0deg);
	opacity: 0;
	pointer-events: none;
}

.shot-pills {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	padding: 4px;
	border-radius: 999px;
	background: var(--cell);
}

.shot-pill {
	height: 28px;
	padding: 0 12px;
	border-radius: 999px;
	font-size: 12.5px;
	font-weight: 600;
	color: var(--ink-dim);
	transition:
		background-color 0.25s ease,
		color 0.25s ease;
}

.shot-pill:hover {
	color: var(--ink);
}

.shot-pill.active {
	background: var(--card);
	color: var(--accent);
	box-shadow: 0 2px 8px var(--shadow-soft);
}

@media (max-width: 720px) {
	.zhengdian-layout {
		grid-template-columns: minmax(0, 1fr);
		gap: 22px;
	}

	.phone-fan {
		height: 258px;
	}

	.device-shot {
		width: 116px;
	}

	.device-shot[data-slot="left"] {
		transform: translateX(-56px) translateY(12px) scale(0.84) rotate(-7deg);
	}

	.device-shot[data-slot="right"] {
		transform: translateX(56px) translateY(12px) scale(0.84) rotate(7deg);
	}
}
</style>

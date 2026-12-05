<script setup lang="ts">
import { computed, ref } from "vue";
import { useGitHubData } from "@/composables/useGitHubData";
import { getLangColor } from "@/constants/lang-colors";
import { formatNumber, normalizeDisplayText } from "@/utils/format";
import type { ContributionRepo, PullRequest } from "@/types/github";

type FootprintTab = "repos" | "contribs";

const activeTab = ref<FootprintTab>("repos");
const { projects, contributions, posts, loading, error, postsLoading, postsError } = useGitHubData();

const visiblePosts = computed(() => posts.value.slice(0, 6));
const visibleProjects = computed(() => projects.value.slice(0, 6));
const visibleContributions = computed(() => contributions.value.slice(0, 6));

const formatPostIndex = (index: number): string => String(index + 1).padStart(2, "0");

const getDisplayPr = (repo: ContributionRepo): PullRequest | undefined => {
	return repo.prs.find((pr) => pr.state === "MERGED") || repo.prs[0];
};

const hasMergedPr = (repo: ContributionRepo): boolean => {
	return repo.prs.some((pr) => pr.state === "MERGED");
};

const getContributionHref = (repo: ContributionRepo): string => {
	const displayPr = getDisplayPr(repo);
	if (repo.prs.length === 1 && displayPr) {
		return displayPr.html_url;
	}
	return repo.repo_url;
};

const getContributionDescription = (repo: ContributionRepo): string => {
	const displayPr = getDisplayPr(repo);
	return normalizeDisplayText(displayPr?.title || repo.description);
};
</script>

<template>
	<section class="lower-duo-section" aria-label="近期文章与开源足迹">
		<!-- 左栏：近期文章 -->
		<article class="bento-card blog-board">
			<div class="board-head">
				<div class="board-title-group">
					<h2>近期文章</h2>
					<p>来自小饭桌博客的最新折腾与复盘记录</p>
				</div>
				<a
					class="board-aside-link"
					href="https://blog.zkl2333.com"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>全部文章</span>
					<span class="arrow-glyph" aria-hidden="true">↗</span>
				</a>
			</div>

			<!-- 加载骨架态 -->
			<div v-if="postsLoading" class="footprint-skeleton" aria-label="正在加载近期文章">
				<div v-for="i in 6" :key="i" class="skeleton-row"></div>
			</div>

			<!-- 空数据/错误兜底态 -->
			<div v-else-if="visiblePosts.length === 0" class="footprint-empty">
				<p>{{ postsError ? "暂时无法获取近期文章列表" : "暂无近期文章记录" }}</p>
			</div>

			<ol v-else class="blog-list">
				<li v-for="(post, index) in visiblePosts" :key="post.url">
					<a
						class="blog-item"
						:href="post.url"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span class="blog-num mono">{{ formatPostIndex(index) }}</span>
						<span class="blog-body">
							<span class="blog-title">{{ normalizeDisplayText(post.title) }}</span>
							<span class="blog-meta mono">
								{{ post.date }}<template v-if="post.summary"> · {{ normalizeDisplayText(post.summary) }}</template>
							</span>
						</span>
						<span class="blog-arrow arrow-glyph" aria-hidden="true">↗</span>
					</a>
				</li>
			</ol>
		</article>

		<!-- 右栏：开源足迹 -->
		<article class="bento-card footprint-board">
			<div class="board-head board-head--stack-mobile">
				<div class="board-title-group">
					<h2>开源足迹</h2>
					<p>独立维护仓库与上游社区 Pull Request</p>
				</div>

				<div class="counter-tabs" role="tablist" aria-label="切换开源足迹分类">
					<button
						type="button"
						class="counter-tab"
						:class="{ active: activeTab === 'repos' }"
						role="tab"
						:aria-selected="activeTab === 'repos'"
						@click="activeTab = 'repos'"
					>
						高星仓库
					</button>
					<button
						type="button"
						class="counter-tab"
						:class="{ active: activeTab === 'contribs' }"
						role="tab"
						:aria-selected="activeTab === 'contribs'"
						@click="activeTab = 'contribs'"
					>
						社区贡献
					</button>
				</div>
			</div>

			<!-- 加载骨架态 -->
			<div v-if="loading" class="footprint-skeleton" aria-label="正在加载开源数据">
				<div v-for="i in 6" :key="i" class="skeleton-row"></div>
			</div>

			<!-- 高星仓库面板 -->
			<div v-else-if="activeTab === 'repos'" class="footprint-panel" role="tabpanel">
				<div v-if="visibleProjects.length === 0" class="footprint-empty">
					<p>{{ error ? "暂时无法获取开源仓库列表" : "暂无开源仓库记录" }}</p>
				</div>
				<a
					v-for="repo in visibleProjects"
					v-else
					:key="repo.name"
					class="repo-row"
					:href="repo.html_url"
					target="_blank"
					rel="noopener noreferrer"
				>
					<div class="repo-row-main">
						<div class="repo-name-line">
							<span class="repo-name mono">{{ repo.name }}</span>
							<span class="repo-lang">
								<i :class="getLangColor(repo.language)" aria-hidden="true"></i>
								{{ repo.language }}
							</span>
						</div>
						<p class="repo-desc">{{ normalizeDisplayText(repo.description) }}</p>
					</div>
					<span class="repo-star mono">★ {{ formatNumber(repo.stargazers_count) }}</span>
				</a>
			</div>

			<!-- 社区贡献面板 -->
			<div v-else class="footprint-panel" role="tabpanel">
				<div v-if="visibleContributions.length === 0" class="footprint-empty">
					<p>暂时无法获取社区贡献记录</p>
				</div>
				<a
					v-for="repo in visibleContributions"
					v-else
					:key="repo.repo_url"
					class="repo-row"
					:href="getContributionHref(repo)"
					target="_blank"
					rel="noopener noreferrer"
				>
					<div class="repo-row-main">
						<div class="repo-name-line">
							<span class="repo-name mono">{{ repo.repo_full_name }}</span>
							<span class="pr-badge">
								{{ hasMergedPr(repo) ? "Merged" : `${repo.prs.length} PR` }}
							</span>
						</div>
						<p class="repo-desc">{{ getContributionDescription(repo) }}</p>
					</div>
					<span class="repo-star mono">★ {{ formatNumber(repo.stars) }}</span>
				</a>
			</div>

			<div class="footprint-footer">
				<a
					class="board-aside-link"
					href="https://github.com/zkl2333"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>在 GitHub 查看全部动态</span>
					<span class="arrow-glyph" aria-hidden="true">↗</span>
				</a>
			</div>
		</article>
	</section>
</template>

<style scoped>
.lower-duo-section {
	display: grid;
	grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
	gap: 20px;
	align-items: stretch;
}

.blog-board,
.footprint-board {
	display: flex;
	flex-direction: column;
}

.board-head {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12px;
	margin-bottom: 14px;
}

.board-title-group {
	min-width: 0;
}

.board-title-group h2 {
	margin: 0;
	font-size: 19px;
	font-weight: 720;
	letter-spacing: -0.015em;
	line-height: 1.25;
	color: var(--ink);
}

.board-title-group p {
	margin: 3px 0 0;
	font-size: 13px;
	color: var(--ink-dim);
	line-height: 1.4;
}

.board-aside-link {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	font-size: 12.5px;
	font-weight: 600;
	color: var(--ink-dim);
	white-space: nowrap;
	flex-shrink: 0;
	padding-top: 2px;
	transition: color 0.2s ease;
}

.board-aside-link:hover {
	color: var(--accent);
}

.board-aside-link:hover .arrow-glyph {
	transform: translate(1.5px, -1.5px);
}

/* 近期文章列表 */
.blog-list {
	list-style: none;
	margin: 0;
	padding: 0;
	display: flex;
	flex-direction: column;
	flex: 1;
	justify-content: space-between;
}

.blog-list li + li {
	border-top: 1px dashed var(--divider);
}

.blog-item {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 11px 10px;
	border-radius: 12px;
	transition:
		background-color 0.24s ease,
		transform 0.28s var(--ease-spring);
}

.blog-item:hover {
	background: var(--cell);
	transform: translateX(3px);
}

.blog-num {
	font-size: 12px;
	font-weight: 700;
	color: var(--accent);
	flex-shrink: 0;
}

.blog-body {
	display: flex;
	flex-direction: column;
	gap: 2px;
	flex: 1;
	min-width: 0;
}

.blog-title {
	font-size: 14px;
	font-weight: 620;
	line-height: 1.4;
	color: var(--ink);
	transition: color 0.2s ease;
}

.blog-item:hover .blog-title {
	color: var(--accent);
}

.blog-meta {
	display: block;
	font-size: 11.5px;
	color: var(--ink-dim);
	line-height: 1.35;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.blog-arrow {
	font-size: 13px;
	color: var(--ink-faint);
	flex-shrink: 0;
	transition:
		color 0.2s ease,
		transform 0.24s var(--ease-spring);
}

.blog-item:hover .blog-arrow {
	color: var(--accent);
	transform: translate(2px, -2px);
}

/* 开源足迹 Tab */
.counter-tabs {
	display: inline-flex;
	align-items: center;
	padding: 3px;
	border-radius: 999px;
	background: var(--cell);
	flex-shrink: 0;
}

.counter-tab {
	height: 28px;
	padding: 0 11px;
	border-radius: 999px;
	font-size: 12px;
	font-weight: 600;
	color: var(--ink-dim);
	white-space: nowrap;
	transition:
		background-color 0.22s ease,
		color 0.22s ease;
}

.counter-tab.active {
	background: var(--card);
	color: var(--accent);
	box-shadow: 0 2px 7px var(--shadow-soft);
}

.footprint-panel {
	display: flex;
	flex-direction: column;
	flex: 1;
}

.repo-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	padding: 10px 10px;
	border-radius: 12px;
	transition:
		background-color 0.24s ease,
		transform 0.28s var(--ease-spring);
}

.repo-row + .repo-row {
	border-top: 1px dashed var(--divider);
}

.repo-row:hover {
	background: var(--cell);
	transform: translateX(3px);
}

.repo-row-main {
	min-width: 0;
	flex: 1;
}

.repo-name-line {
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}

.repo-name {
	font-size: 13px;
	font-weight: 700;
	color: var(--ink);
	line-height: 1.3;
	transition: color 0.2s ease;
}

.repo-row:hover .repo-name {
	color: var(--accent);
}

.repo-lang {
	display: inline-flex;
	align-items: center;
	gap: 5px;
	font-size: 11.5px;
	color: var(--ink-dim);
	line-height: 1.2;
}

.repo-lang i {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	display: block;
}

.pr-badge {
	padding: 1px 7px;
	border-radius: 999px;
	background: var(--status-ok-soft);
	color: var(--status-ok);
	font-size: 11px;
	font-weight: 700;
	line-height: 1.3;
}

.repo-desc {
	margin: 3px 0 0;
	font-size: 12px;
	line-height: 1.45;
	color: var(--ink-dim);
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.repo-star {
	flex-shrink: 0;
	padding: 3px 9px;
	border-radius: 999px;
	background: var(--cell);
	font-size: 11.5px;
	font-weight: 700;
	color: var(--ink);
	line-height: 1.3;
	transition:
		background-color 0.2s ease,
		color 0.2s ease;
}

.repo-row:hover .repo-star {
	background: var(--accent-soft);
	color: var(--accent);
}

.footprint-skeleton {
	display: flex;
	flex-direction: column;
	gap: 10px;
	flex: 1;
}

.skeleton-row {
	height: 52px;
	border-radius: 12px;
	background: var(--cell);
	opacity: 0.7;
	animation: pulse-skeleton 1.5s ease-in-out infinite;
}

@keyframes pulse-skeleton {
	0%,
	100% {
		opacity: 0.45;
	}
	50% {
		opacity: 0.85;
	}
}

.footprint-empty {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 32px 16px;
	color: var(--ink-dim);
	font-size: 13px;
}

.footprint-footer {
	margin-top: 12px;
	padding-top: 12px;
	border-top: 1px dashed var(--divider);
	display: flex;
	justify-content: flex-end;
}

@media (max-width: 980px) {
	.lower-duo-section {
		grid-template-columns: minmax(0, 1fr);
	}
}

@media (max-width: 520px) {
	.board-head--stack-mobile {
		flex-direction: column;
		align-items: flex-start;
	}
}
</style>

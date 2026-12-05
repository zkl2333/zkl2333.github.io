<script setup lang="ts">
import { useTheme } from "@/composables/useTheme";

const baseUrl = import.meta.env.BASE_URL;
const { setTheme } = useTheme();

const toggleTheme = () => {
	const isCurrentlyDark = document.documentElement.dataset.theme === "dark";
	setTheme(isCurrentlyDark ? "light" : "dark");
};

const navLinks = [
	{ label: "博客", href: "https://blog.zkl2333.com", external: true },
	{ label: "GitHub", href: "https://github.com/zkl2333", external: true },
	{ label: "Twitter", href: "https://twitter.com/zkl2333", external: true },
	{ label: "邮件", href: "mailto:i@zkl2333.com", external: false },
];
</script>

<template>
	<header class="site-header">
		<a class="brand-mark" href="#top" id="top">
			<img
				class="brand-avatar"
				:src="`${baseUrl}favicon.png`"
				alt="多吃点头像"
				width="36"
				height="36"
			/>
			<span class="brand-identity">
				<span class="brand-name">多吃点</span>
				<span class="brand-handle mono">@zkl2333</span>
			</span>
		</a>

		<nav class="top-nav" aria-label="站外链接与主题">
			<a
				v-for="item in navLinks"
				:key="item.label"
				class="top-nav__link"
				:href="item.href"
				:target="item.external ? '_blank' : undefined"
				:rel="item.external ? 'noopener noreferrer' : undefined"
			>
				{{ item.label }}
			</a>

			<button
				class="theme-toggle-btn"
				type="button"
				aria-label="切换明暗主题"
				title="切换明暗主题"
				@click="toggleTheme"
			>
				<svg
					class="theme-only-light"
					viewBox="0 0 24 24"
					width="16"
					height="16"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
				</svg>
				<svg
					class="theme-only-dark"
					viewBox="0 0 24 24"
					width="16"
					height="16"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="4" />
					<path
						d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
					/>
				</svg>
			</button>
		</nav>
	</header>
</template>

<style scoped>
.site-header {
	padding-top: clamp(26px, 4.2vw, 44px);
	padding-bottom: clamp(28px, 4.5vw, 48px);
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
}

.brand-mark {
	display: inline-flex;
	align-items: center;
	gap: 11px;
	min-width: 0;
}

.brand-avatar {
	width: 36px;
	height: 36px;
	border-radius: 999px;
	object-fit: cover;
	flex-shrink: 0;
	background: var(--cell);
	box-shadow: 0 4px 12px var(--shadow-soft);
}

.brand-identity {
	display: inline-flex;
	align-items: baseline;
	gap: 8px;
	min-width: 0;
	flex-wrap: wrap;
}

.brand-name {
	font-size: 15.5px;
	font-weight: 650;
	letter-spacing: -0.01em;
	line-height: 1.2;
	color: var(--ink);
}

.brand-handle {
	font-size: 13px;
	color: var(--ink-faint);
	line-height: 1.2;
}

.top-nav {
	display: inline-flex;
	align-items: center;
	gap: 18px;
	flex-shrink: 0;
}

.top-nav__link {
	font-size: 13.5px;
	font-weight: 500;
	color: var(--ink-dim);
	line-height: 1;
	padding-block: 4px;
	transition: color 0.2s ease;
}

.top-nav__link:hover {
	color: var(--accent);
}

.theme-toggle-btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	border-radius: 999px;
	color: var(--ink-dim);
	background: var(--cell);
	transition:
		color 0.2s ease,
		background-color 0.2s ease,
		transform 0.25s var(--ease-spring);
}

.theme-toggle-btn:hover {
	color: var(--accent);
	background: var(--cell-hover);
	transform: rotate(10deg);
}

@media (max-width: 600px) {
	.site-header {
		flex-wrap: wrap;
		row-gap: 14px;
		padding-bottom: 24px;
	}

	.top-nav {
		width: 100%;
		justify-content: space-between;
		gap: 12px;
		padding-top: 10px;
		border-top: 1px solid var(--divider);
	}
}
</style>

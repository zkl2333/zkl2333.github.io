<template>
	<section class="hero" aria-label="个人简介">
		<h1 class="hero__title">
			主业大前端，<br />
			业余靠 AI <span class="hero__title-accent">把脑洞搓成真东西</span>。
		</h1>

		<div class="hero__meta-row">
			<p class="hero__bio">
				想用什么就自己做一个。长文在<a
					class="editorial-link editorial-link--lead"
					href="https://blog.zkl2333.com"
					target="_blank"
					rel="noopener noreferrer"
					>小饭桌博客</a
				>，代码在<a
					class="editorial-link editorial-link--lead"
					href="https://github.com/zkl2333"
					target="_blank"
					rel="noopener noreferrer"
					>GitHub</a
				>。
			</p>

			<div class="status-beacon" aria-label="当前状态">
				<span class="status-beacon__dot" aria-hidden="true"></span>
				<span>杭州 · 业余折腾选手</span>
			</div>
		</div>
	</section>
</template>

<style scoped>
.hero {
	padding-top: clamp(8px, 1.8vw, 20px);
	padding-bottom: clamp(44px, 6.5vw, 72px);
}

.hero__title {
	margin: 0;
	font-family: var(--font-sans);
	font-size: clamp(1.72rem, 4.2vw, 3.05rem);
	font-weight: 760;
	letter-spacing: -0.028em;
	line-height: 1.22;
	color: var(--ink);
}

@media (max-width: 480px) {
	.hero__title {
		font-size: clamp(1.55rem, 6.8vw, 1.88rem);
		line-height: 1.26;
	}
}

.hero__title-accent {
	color: var(--accent);
}

.hero__meta-row {
	margin-top: 22px;
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	gap: 18px 24px;
	flex-wrap: wrap;
}

.hero__bio {
	margin: 0;
	max-width: 520px;
	font-size: 15.5px;
	line-height: 1.75;
	color: var(--ink-dim);
}

.editorial-link {
	color: var(--ink);
	white-space: nowrap;
	text-decoration: underline;
	text-decoration-color: var(--hairline-strong);
	text-underline-offset: 4px;
	text-decoration-thickness: 1.2px;
	transition:
		color 0.2s ease,
		text-decoration-color 0.2s ease;
}

.editorial-link--lead {
	margin-left: 0.2em;
}

.editorial-link:hover {
	color: var(--accent);
	text-decoration-color: var(--accent);
}

.status-beacon {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	font-size: 13px;
	color: var(--ink-dim);
	line-height: 1.2;
	white-space: nowrap;
	padding-bottom: 4px;
}

.status-beacon__dot {
	position: relative;
	width: 7px;
	height: 7px;
	border-radius: 999px;
	background-color: var(--status-ok);
	flex-shrink: 0;
}

.status-beacon__dot::after {
	content: "";
	position: absolute;
	inset: -4px;
	border-radius: 999px;
	background-color: var(--status-ok);
	opacity: 0.32;
	animation: pulse-ring 2.6s ease-out infinite;
}

@keyframes pulse-ring {
	0% {
		transform: scale(0.75);
		opacity: 0.45;
	}
	70% {
		transform: scale(1.75);
		opacity: 0;
	}
	100% {
		transform: scale(1.75);
		opacity: 0;
	}
}
</style>

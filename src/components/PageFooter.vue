<template>
	<footer class="site-footer">
		<span class="mono">© 2017–2026 zkl2333</span>
		<span class="footer-sep" aria-hidden="true">·</span>
		<a
			href="https://beian.miit.gov.cn/"
			target="_blank"
			rel="noopener noreferrer"
		>
			浙ICP备17004361号-1
		</a>
	</footer>
</template>

<style scoped>
.site-footer {
	margin-top: clamp(36px, 5vw, 52px);
	padding-top: 22px;
	border-top: 1px dashed var(--divider);
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 8px 12px;
	font-size: 13px;
	color: var(--ink-dim);
}

.site-footer a {
	transition: color 0.2s ease;
}

.site-footer a:hover {
	color: var(--accent);
}
</style>

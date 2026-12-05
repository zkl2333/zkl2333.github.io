<script setup lang="ts">
import SiteHeader from "@/components/SiteHeader.vue";
import HeroSection from "@/components/HeroSection.vue";
import ProjectsBento from "@/components/ProjectsBento.vue";
import LowerSection from "@/components/LowerSection.vue";
import PageFooter from "@/components/PageFooter.vue";
</script>

<template>
	<div class="page-shell">
		<div class="page-container">
			<SiteHeader />

			<main>
				<HeroSection />
				<ProjectsBento />
				<LowerSection />
			</main>

			<PageFooter />
		</div>
	</div>
</template>

<style scoped>
.page-shell {
	min-height: 100dvh;
	padding-bottom: clamp(48px, 6vw, 76px);
}
</style>

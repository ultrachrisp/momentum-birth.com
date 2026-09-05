<script setup lang="ts"></script>

<template>
	<div class="site-wrapper">
		<AppNav />
		<slot />
		<AppFooter />
	</div>
</template>

<style scoped>
.site-wrapper {
	min-height: 100vh;
	display: flex;
	flex-direction: column;
}
</style>

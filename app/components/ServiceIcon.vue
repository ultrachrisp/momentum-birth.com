<script setup lang="ts">
const { src, alt, title } = defineProps<{
	src: string;
	alt: string;
	title: string;
}>();
</script>

<template>
	<div class="wrap">
		<img
			:alt
			:src
			width="100"
			height="100"
		>
		<h3>{{ title }}</h3>
	</div>
</template>

<style scoped>
.wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  overflow: overflow-wrap;
}

img {
  background-color: var(--color-icon-background);
  border-radius: 50%;
  padding: 0.25em;
  flex: 1 0 auto;
}
</style>

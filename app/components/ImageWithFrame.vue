<script setup lang="ts">
const { src } = defineProps<{ src: string }>();
</script>

<template>
	<div class="frame">
		<NuxtImg
			:src
			alt="Tiffany"
			class="frame-img"
			fit="cover"
		/>
	</div>
</template>

<style>
.frame {
  border-radius: 400px 400px 8px 8px;
  border: 3px solid var(--color-brand-secondary);
  padding: 10px;
  corner-shape: round;
}

.frame-img {
  corner-shape: inherit;
  border: inherit;
  border-radius: inherit;
  box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.4);
}
</style>

<script setup lang="ts">
interface Props {
	src: string;
	alt?: string;
	width?: number | string;
	height?: number | string;
}

withDefaults(defineProps<Props>(), {
	alt: "Doula support portrait",
	width: 480,
	height: 600,
});
</script>

<template>
	<div class="frame-outer">
		<div class="frame-inner">
			<NuxtImg
				:src="src"
				:alt="alt"
				:width="width"
				:height="height"
				class="frame-img"
				fit="cover"
			/>
		</div>
	</div>
</template>

<style scoped>
.frame-outer {
	border-radius: 400px 400px 16px 16px;
	border: 1.5px solid var(--color-brand-secondary);
	padding: 10px;
	background-color: var(--color-bg-card);
	box-shadow: var(--shadow-card);
	display: inline-block;
	width: 100%;
	max-width: 460px;
	transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.frame-outer:hover {
	transform: translateY(-3px);
	box-shadow: var(--shadow-card-hover);
}

.frame-inner {
	border-radius: 390px 390px 8px 8px;
	overflow: hidden;
	position: relative;
	width: 100%;
	aspect-ratio: 4 / 5;
	background: var(--color-bg-subtle);
}

.frame-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}
</style>

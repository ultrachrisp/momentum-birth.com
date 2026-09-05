<script setup lang="ts">
defineProps<{
	src: string;
	alt: string;
	title: string;
	description?: string;
}>();
</script>

<template>
	<div class="service-pill-item">
		<div class="icon-bubble">
			<img
				:src="src"
				:alt="alt"
				width="48"
				height="48"
				class="icon-img"
			>
		</div>
		<div class="content">
			<h3 class="title">
				{{ title }}
			</h3>
			<p
				v-if="description"
				class="desc"
			>
				{{ description }}
			</p>
		</div>
	</div>
</template>

<style scoped>
.service-pill-item {
	display: flex;
	align-items: center;
	gap: 1.25rem;
	padding: 1.25rem 1.75rem;
	background-color: var(--color-bg-card);
	border: 1px solid var(--color-border-subtle);
	border-radius: var(--radius-card-sm);
	box-shadow: var(--shadow-card);
	transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
	flex: 1 1 280px;
}

.service-pill-item:hover {
	transform: translateY(-2px);
	box-shadow: var(--shadow-card-hover);
	border-color: var(--color-border-accent);
}

.icon-bubble {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 60px;
	height: 60px;
	border-radius: 50%;
	background: linear-gradient(135deg, var(--color-brand-plum-light), var(--color-brand-sand));
	border: 1px solid var(--color-border-accent);
	flex-shrink: 0;
}

.icon-img {
	width: 32px;
	height: 32px;
	object-fit: contain;
}

.content {
	display: flex;
	flex-direction: column;
	gap: 0.2rem;
}

.title {
	font-family: var(--font-sans);
	font-size: 1rem;
	font-weight: 700;
	letter-spacing: 0.04em;
	text-transform: uppercase;
	color: var(--color-text-main);
	margin: 0;
}

.desc {
	font-family: var(--font-sans);
	font-size: 0.9rem;
	color: var(--color-text-muted);
	line-height: 1.4;
	margin: 0;
}
</style>

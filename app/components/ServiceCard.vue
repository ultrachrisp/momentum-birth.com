<script setup lang="ts">
export interface ServiceItem {
	id: string;
	tag: string;
	title: string;
	description: string;
	imageSrc: string;
	imageAlt: string;
	inclusions: string[];
	ctaText?: string;
	ctaLink?: string;
	featured?: boolean;
}

const props = defineProps<{
	service: ServiceItem;
}>();
</script>

<template>
	<article
		:class="['service-card', { 'is-featured': props.service.featured }]"
		:aria-labelledby="`service-title-${props.service.id}`"
	>
		<div class="card-media">
			<NuxtImg
				:src="props.service.imageSrc"
				:alt="props.service.imageAlt"
				width="600"
				height="420"
				class="service-img"
				fit="cover"
				loading="lazy"
			/>
			<span class="card-badge">{{ props.service.tag }}</span>
		</div>

		<div class="card-content">
			<h3
				:id="`service-title-${props.service.id}`"
				class="card-title"
			>
				{{ props.service.title }}
			</h3>

			<p class="card-desc">
				{{ props.service.description }}
			</p>

			<div class="card-divider" />

			<div class="card-inclusions">
				<h4 class="inclusions-title">
					What is included:
				</h4>
				<ul class="inclusions-list">
					<li
						v-for="(item, idx) in props.service.inclusions"
						:key="idx"
						class="inclusion-item"
					>
						<span
							class="check-icon"
							aria-hidden="true"
						>&check;</span>
						<span>{{ item }}</span>
					</li>
				</ul>
			</div>

			<div class="card-footer">
				<a
					:href="props.service.ctaLink || '#contact'"
					class="btn-pill btn-card-action"
				>
					{{ props.service.ctaText || 'Inquire About This Service' }}
				</a>
			</div>
		</div>
	</article>
</template>

<style scoped>
.service-card {
	background: var(--color-bg-card);
	border: 1px solid var(--color-border-subtle);
	border-radius: var(--radius-card);
	overflow: hidden;
	box-shadow: var(--shadow-card);
	display: flex;
	flex-direction: column;
	transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
	height: 100%;
}

.service-card:hover {
	transform: translateY(-6px);
	box-shadow: var(--shadow-card-hover);
	border-color: var(--color-border-accent);
}

.service-card.is-featured {
	border-color: var(--color-brand-secondary);
	box-shadow:
		rgba(188, 128, 52, 0.12) 0px 0px 0px 2px,
		var(--shadow-card);
}

.card-media {
	position: relative;
	width: 100%;
	aspect-ratio: 16 / 10;
	overflow: hidden;
	background: var(--color-bg-subtle);
}

.service-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.service-card:hover .service-img {
	transform: scale(1.04);
}

.card-badge {
	position: absolute;
	top: 1rem;
	left: 1rem;
	padding: 0.35rem 0.85rem;
	border-radius: var(--radius-pill);
	background: rgba(255, 255, 255, 0.92);
	backdrop-filter: blur(8px);
	color: var(--color-brand-plum);
	font-family: var(--font-sans);
	font-size: 0.75rem;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-content {
	padding: 1.75rem clamp(1.25rem, 3vw, 2rem) 2rem;
	display: flex;
	flex-direction: column;
	flex: 1;
}

.card-title {
	font-size: 1.55rem;
	font-weight: 600;
	line-height: 1.3;
	margin-bottom: 0.75rem;
	color: var(--color-text-main);
}

.card-desc {
	font-size: 0.98rem;
	line-height: 1.6;
	color: var(--color-text-muted);
	margin-bottom: 1.25rem;
}

.card-divider {
	height: 1px;
	background-color: var(--color-border-subtle);
	margin-bottom: 1.25rem;
}

.card-inclusions {
	flex: 1;
	margin-bottom: 1.75rem;
}

.inclusions-title {
	font-family: var(--font-sans);
	font-size: 0.825rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: var(--color-text-subtle);
	margin-bottom: 0.75rem;
}

.inclusions-list {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: 0.55rem;
}

.inclusion-item {
	display: flex;
	align-items: flex-start;
	gap: 0.6rem;
	font-size: 0.925rem;
	line-height: 1.45;
	color: var(--color-text-muted);
}

.check-icon {
	color: var(--color-brand-plum);
	font-weight: bold;
	font-size: 1rem;
	flex-shrink: 0;
	margin-top: 0.05rem;
}

.card-footer {
	margin-top: auto;
}

.btn-card-action {
	width: 100%;
	background-color: var(--color-brand-plum-light);
	color: var(--color-brand-plum);
	border: 1px solid var(--color-border-accent);
	font-size: 0.9rem;
	padding: 0.75rem 1.25rem;
}

.service-card:hover .btn-card-action {
	background-color: var(--color-brand-plum);
	color: var(--color-text-inverted);
}
</style>

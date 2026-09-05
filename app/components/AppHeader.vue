<script setup lang="ts"></script>

<template>
	<header class="hero">
		<div class="hero-container container-page">
			<div class="hero-copy">
				<span class="eyebrow">Certified Doula &amp; Bodyworker</span>
				<h1 class="hero-title">
					Support for you in your birth journey
				</h1>
				<p class="hero-desc">
					Compassionate, empowering guidance tailored to your unique birth preferences. Offering continuous emotional, educational, and physical care throughout pregnancy, labor, and postpartum recovery.
				</p>
				<div class="hero-actions">
					<a
						href="#contact"
						class="btn-pill btn-primary"
					>
						Book A Free Discovery Call
					</a>
					<a
						href="#what-i-offer"
						class="btn-pill btn-outline"
					>
						Explore Services
					</a>
				</div>
				<p class="hero-subtext">
					Based in the Netherlands &bull; In-person &amp; virtual support
				</p>
			</div>
			<div class="hero-visual">
				<div class="arch-card">
					<img
						src="/logo.svg"
						alt="Momentum Birth &amp; Rebirth Logo"
						width="320"
						height="320"
						class="hero-logo"
					>
				</div>
			</div>
		</div>
	</header>
</template>

<style scoped>
.hero {
	padding-top: 2rem;
	padding-bottom: 2rem;
}

.hero-container {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	gap: 3rem;
	background: linear-gradient(145deg, var(--color-bg-card) 0%, var(--color-brand-sand-light) 100%);
	border: 1px solid var(--color-border-subtle);
	border-radius: var(--radius-card);
	padding: clamp(2rem, 5vw, 4rem);
	box-shadow: var(--shadow-card);
}

.hero-copy {
	flex: 1.2;
	max-width: 620px;
}

.hero-title {
	font-size: clamp(2.4rem, 4.5vw, 3.8rem);
	line-height: 1.15;
	font-weight: 500;
	margin-bottom: 1.25rem;
	letter-spacing: -0.015em;
}

.hero-desc {
	font-size: 1.15rem;
	line-height: 1.65;
	color: var(--color-text-muted);
	margin-bottom: 2rem;
}

.hero-actions {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1.25rem;
}

.hero-subtext {
	font-size: 0.85rem;
	color: var(--color-text-subtle);
	font-weight: 500;
	margin: 0;
}

.hero-visual {
	flex: 0.9;
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
}

.arch-card {
	width: min(100%, 360px);
	aspect-ratio: 4 / 5;
	border-radius: var(--radius-arch);
	background: linear-gradient(180deg, #ffffff 0%, var(--color-brand-sand) 100%);
	border: 2px solid var(--color-brand-secondary);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 2.5rem;
	box-shadow: var(--shadow-card);
	transition: transform 0.3s ease;
}

.arch-card:hover {
	transform: translateY(-4px);
	box-shadow: var(--shadow-card-hover);
}

.hero-logo {
	width: 100%;
	height: auto;
	max-width: 260px;
	filter: drop-shadow(0px 8px 16px rgba(91, 38, 85, 0.18));
}

@media (min-width: 860px) {
	.hero-container {
		flex-direction: row;
		text-align: left;
	}
}
</style>

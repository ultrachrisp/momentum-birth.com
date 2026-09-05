<script setup lang="ts">
import type { ServiceItem } from "~/components/ServiceCard.vue";

const services: ServiceItem[] = [
	{
		id: "prenatal",
		tag: "Pre-Birth",
		title: "Birth Preparation & Coaching",
		description: "In-depth prenatal guidance to demystify physiological birth, release anxiety, and cultivate grounded confidence for both you and your birth partner.",
		imageSrc: "/service-prenatal.png",
		imageAlt: "Gentle hands holding pregnant belly in supportive care",
		inclusions: [
			"2–3 in-person or virtual prenatal sessions (90 mins each)",
			"Comprehensive birth mapping & preference planning",
			"Coping techniques, breathing, & biomechanics for labor",
			"Partner coaching & hands-on counter-pressure training",
			"Guidance navigating the Dutch maternity system & Kraamzorg",
		],
		ctaText: "Explore Prenatal Care",
		ctaLink: "#contact",
	},
	{
		id: "labor",
		tag: "Labor & Birth",
		title: "Continuous Labor Support",
		description: "Dedicated, continuous bedside presence throughout your labor and delivery—providing physical relief, emotional anchoring, and gentle advocacy.",
		imageSrc: "/service-labor.png",
		imageAlt: "Compassionate hand holding during labor and birth",
		inclusions: [
			"24/7 on-call availability from 37 weeks until birth",
			"Continuous, non-stop support at home and in hospital",
			"Shiatsu acupressure, massage, & movement techniques",
			"Calm environment creation & partner encouragement",
			"Immediate golden hour & initial feeding support",
		],
		ctaText: "Explore Labor Support",
		ctaLink: "#contact",
		featured: true,
	},
	{
		id: "postpartum",
		tag: "Postpartum",
		title: "Postpartum Nurture & Recovery",
		description: "Tender, holistic fourth-trimester holding designed to nourish the new mother, decompress the birth story, and bring calm to early newborn life.",
		imageSrc: "/service-postpartum.png",
		imageAlt: "Mother tenderly cradling newborn baby",
		inclusions: [
			"1–2 nourishing in-home postpartum visits (2 hours each)",
			"Birth story debriefing & emotional decompression",
			"Gentle recovery guidance & infant soothing techniques",
			"Shiatsu restorative touch & warming postpartum tea",
			"Continuous text & phone support through the fourth trimester",
		],
		ctaText: "Explore Postpartum Care",
		ctaLink: "#contact",
	},
];
</script>

<template>
	<section
		id="what-i-offer"
		class="services-section container-page"
		aria-labelledby="services-heading"
	>
		<!-- Section Header -->
		<div class="section-header">
			<span class="eyebrow">What I Offer</span>
			<h2
				id="services-heading"
				class="section-title"
			>
				How I Can Walk Beside You
			</h2>
			<p class="section-subtitle">
				Every family’s journey into parenthood is unique. All services are tailored to your values, preferences, and cultural background—available in-person across the Netherlands and online worldwide.
			</p>
		</div>

		<!-- 3 Services Grid -->
		<div class="services-grid">
			<ServiceCard
				v-for="service in services"
				:key="service.id"
				:service="service"
			/>
		</div>

		<!-- Emotional Anchor Quote Banner (Framer Template Inspiration) -->
		<div class="quote-banner">
			<div class="quote-inner">
				<p class="quote-text">
					&ldquo;I hold a space for you to be fully seen, heard, and supported—this is when your birth journey truly flourishes.&rdquo;
				</p>
				<p class="quote-author">
					&mdash; Tiffany, Certified Doula &amp; Bodyworker
				</p>
				<div class="quote-action">
					<a
						href="#contact"
						class="btn-pill btn-primary"
					>
						Book A Free 45-Min Discovery Call
					</a>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.services-section {
	margin-block: 4.5rem 5rem;
}

.section-header {
	text-align: center;
	max-width: 720px;
	margin-inline: auto;
	margin-bottom: 3.5rem;
}

.section-title {
	font-size: clamp(2.2rem, 4vw, 3.2rem);
	line-height: 1.2;
	font-weight: 500;
	margin-bottom: 1rem;
}

.section-subtitle {
	font-size: 1.1rem;
	line-height: 1.65;
	color: var(--color-text-muted);
	margin: 0;
}

.services-grid {
	display: grid;
	grid-template-columns: 1fr;
	gap: 2rem;
	margin-bottom: 4rem;
}

@media (min-width: 768px) {
	.services-grid {
		grid-template-columns: repeat(2, 1fr);
	}
}

@media (min-width: 1080px) {
	.services-grid {
		grid-template-columns: repeat(3, 1fr);
	}
}

/* Quote Banner */
.quote-banner {
	background: linear-gradient(135deg, var(--color-bg-card) 0%, var(--color-brand-sand-light) 50%, var(--color-brand-plum-light) 100%);
	border: 1px solid var(--color-border-accent);
	border-radius: var(--radius-card);
	padding: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem);
	box-shadow: var(--shadow-card);
	text-align: center;
	position: relative;
	overflow: hidden;
}

.quote-inner {
	max-width: 760px;
	margin-inline: auto;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.quote-text {
	font-family: var(--font-serif);
	font-size: clamp(1.35rem, 2.5vw, 1.85rem);
	font-style: italic;
	line-height: 1.45;
	color: var(--color-brand-plum);
	margin-bottom: 1rem;
}

.quote-author {
	font-family: var(--font-sans);
	font-size: 0.95rem;
	font-weight: 600;
	letter-spacing: 0.05em;
	text-transform: uppercase;
	color: var(--color-text-subtle);
	margin-bottom: 2rem;
}

.quote-action {
	display: flex;
	justify-content: center;
}
</style>

<script setup lang="ts"></script>

<template>
	<section
		id="contact"
		class="cta-section container-page"
		aria-labelledby="cta-heading"
	>
		<div class="cta-card">
			<div class="cta-inner">
				<span class="eyebrow eyebrow-light">Begin Your Journey</span>
				<h2
					id="cta-heading"
					class="cta-title"
				>
					Take Your First Step Towards an Empowered Birth
				</h2>
				<p class="cta-desc">
					Ready to connect or still have questions about how a doula fits into your plans? Let’s talk. Book a complimentary 45-minute discovery consultation, and let's explore how I can best support your birth and postpartum journey.
				</p>
				<div class="cta-buttons">
					<a
						href="mailto:contact@momentum-birth-rebirth.com?subject=Doula%20Discovery%20Call%20Inquiry"
						class="btn-pill btn-secondary"
					>
						Schedule Free Discovery Call
					</a>
				</div>
				<p class="cta-location-note">
					Serving Amsterdam, Haarlem, Utrecht &amp; surrounding areas &bull; Virtual packages worldwide
				</p>
			</div>
		</div>
	</section>
</template>

<style scoped>
.cta-section {
	margin-block: 4rem 5rem;
}

.cta-card {
	background: linear-gradient(135deg, var(--color-brand-plum) 0%, #3e183a 100%);
	border-radius: var(--radius-card);
	padding: clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem);
	box-shadow: var(--shadow-card-hover);
	text-align: center;
	color: #ffffff;
}

.cta-inner {
	max-width: 720px;
	margin-inline: auto;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.eyebrow-light {
	color: var(--color-brand-sand);
}

.cta-title {
	color: #ffffff;
	font-size: clamp(2rem, 3.8vw, 3rem);
	line-height: 1.2;
	margin-bottom: 1.25rem;
}

.cta-desc {
	font-size: 1.125rem;
	line-height: 1.7;
	color: rgba(255, 255, 255, 0.88);
	margin-bottom: 2.25rem;
}

.cta-buttons {
	margin-bottom: 1.5rem;
}

.cta-location-note {
	font-size: 0.875rem;
	color: rgba(255, 255, 255, 0.7);
	margin: 0;
}
</style>

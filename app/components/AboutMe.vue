<script setup lang="ts"></script>

<template>
	<section
		id="about"
		class="about-section container-page"
		aria-labelledby="about-heading"
	>
		<div class="about-card">
			<div class="about-image-col">
				<ImageWithFrame
					src="/profile.jpg"
					alt="Portrait of your Doula"
				/>
			</div>

			<div class="about-text-col">
				<span class="eyebrow">About Your Doula</span>
				<h2
					id="about-heading"
					class="about-title"
				>
					Holding Space for Your Transformation
				</h2>

				<div class="about-narrative">
					<p>
						I’m deeply passionate about supporting growing families and view childbirth as an extraordinary, sacred rite of passage. Every woman deserves the unwavering companionship of someone who can educate, empower, and nurture her during this transformative time.
					</p>
					<p>
						When I moved to the Netherlands from South Africa, COVID hit just two months later. It sparked deep reflection on how I wanted to dedicate my life. Having always been drawn to maternal health and with a strong background in the healing arts—including Shiatsu and pregnancy massage—I pursued professional Doula training in English in Amsterdam.
					</p>
					<p>
						I had a doula during my own first birth in South Africa who kept me grounded, cheered me on, and helped me find my voice. That life-changing experience showed me how pivotal continuous doula support is. Whether you’re a first-time parent, navigating the Dutch maternity care system as an expat, or preparing to welcome a sibling, I am here to walk alongside you with warmth, expertise, and calm.
					</p>
				</div>

				<!-- Credentials & Pillars (Inspired by Framer Diplomas/Badges) -->
				<div class="credentials-list">
					<div class="credential-item">
						<span class="credential-check">&check;</span>
						<span>Certified Doula (Amsterdam)</span>
					</div>
					<div class="credential-item">
						<span class="credential-check">&check;</span>
						<span>Shiatsu &amp; Pregnancy Bodywork</span>
					</div>
					<div class="credential-item">
						<span class="credential-check">&check;</span>
						<span>Dutch Maternity Care Guide for Expats</span>
					</div>
					<div class="credential-item">
						<span class="credential-check">&check;</span>
						<span>Continuous Labor &amp; Postpartum Care</span>
					</div>
				</div>

				<div class="about-actions">
					<a
						href="#contact"
						class="btn-pill btn-primary"
					>
						Book My Free 45-Min Consultation
					</a>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.about-section {
	margin-block: 4rem;
}

.about-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 3.5rem;
	background-color: var(--color-bg-card);
	border: 1px solid var(--color-border-subtle);
	border-radius: var(--radius-card);
	padding: clamp(2rem, 5vw, 4rem);
	box-shadow: var(--shadow-card);
}

.about-image-col {
	flex: 1;
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
}

.about-text-col {
	flex: 1.25;
	display: flex;
	flex-direction: column;
}

.about-title {
	font-size: clamp(2rem, 3.5vw, 2.75rem);
	line-height: 1.2;
	font-weight: 500;
	margin-bottom: 1.5rem;
}

.about-narrative {
	font-size: 1.05rem;
	line-height: 1.7;
	color: var(--color-text-muted);
	display: flex;
	flex-direction: column;
	gap: 1rem;
	margin-bottom: 2rem;
}

.credentials-list {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
	gap: 0.85rem;
	margin-bottom: 2.25rem;
}

.credential-item {
	display: flex;
	align-items: center;
	gap: 0.6rem;
	font-size: 0.925rem;
	font-weight: 600;
	color: var(--color-text-main);
	background: var(--color-brand-sand-light);
	border: 1px solid var(--color-border-subtle);
	padding: 0.65rem 1rem;
	border-radius: var(--radius-pill);
}

.credential-check {
	color: var(--color-brand-plum);
	font-weight: bold;
	font-size: 1.1rem;
}

.about-actions {
	display: flex;
	align-items: center;
}

@media (min-width: 960px) {
	.about-card {
		flex-direction: row;
		align-items: flex-start;
	}
}
</style>

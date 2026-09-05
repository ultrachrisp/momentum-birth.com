<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
	<footer class="site-footer">
		<div class="footer-container container-page">
			<div class="footer-main">
				<div class="footer-brand">
					<div class="brand-line">
						<img
							src="/logo.svg"
							alt="Momentum Birth &amp; Rebirth"
							width="32"
							height="32"
							class="footer-logo"
						>
						<span class="footer-title">Momentum Birth &amp; Rebirth</span>
					</div>
					<p class="footer-tagline">
						Nurturing doula care, bodywork, and comprehensive birth companion support throughout the Netherlands.
					</p>
				</div>

				<div class="footer-links-group">
					<h4 class="footer-heading">
						Explore
					</h4>
					<ul class="footer-nav">
						<li><a href="#about">About Tiffany</a></li>
						<li><a href="#what-i-offer">What I Offer</a></li>
						<li><a href="#contact">Discovery Call</a></li>
					</ul>
				</div>

				<div class="footer-contact-group">
					<h4 class="footer-heading">
						Connect
					</h4>
					<p class="footer-contact-item">
						Amsterdam &amp; across the Netherlands
					</p>
					<p class="footer-contact-item">
						<a href="mailto:contact@momentum-birth-rebirth.com">contact@momentum-birth-rebirth.com</a>
					</p>
				</div>
			</div>

			<div class="footer-bottom">
				<p>&copy; {{ currentYear }} Momentum Birth &amp; Rebirth. All rights reserved.</p>
				<p class="footer-credits">
					Designed with calm &amp; intention for growing families.
				</p>
			</div>
		</div>
	</footer>
</template>

<style scoped>
.site-footer {
	background-color: var(--color-bg-subtle);
	border-top: 1px solid var(--color-border-subtle);
	padding-top: 4rem;
	padding-bottom: 2.5rem;
	margin-top: 4rem;
}

.footer-main {
	display: grid;
	grid-template-columns: 1fr;
	gap: 2.5rem;
	margin-bottom: 3.5rem;
}

.footer-brand {
	max-width: 420px;
}

.brand-line {
	display: flex;
	align-items: center;
	gap: 0.75rem;
	margin-bottom: 1rem;
}

.footer-logo {
	width: 32px;
	height: 32px;
	object-fit: contain;
}

.footer-title {
	font-family: var(--font-serif);
	font-size: 1.25rem;
	font-weight: 600;
	color: var(--color-brand-plum);
}

.footer-tagline {
	font-size: 0.95rem;
	line-height: 1.6;
	color: var(--color-text-muted);
	margin: 0;
}

.footer-heading {
	font-family: var(--font-sans);
	font-size: 0.85rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: var(--color-text-main);
	margin-bottom: 1rem;
}

.footer-nav {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
}

.footer-nav a {
	font-size: 0.95rem;
	color: var(--color-text-muted);
	transition: color 0.2s ease;
}

.footer-nav a:hover {
	color: var(--color-brand-plum);
}

.footer-contact-item {
	font-size: 0.95rem;
	color: var(--color-text-muted);
	margin-bottom: 0.5rem;
}

.footer-contact-item a {
	color: var(--color-brand-plum);
	text-decoration: underline;
}

.footer-bottom {
	border-top: 1px solid var(--color-border-subtle);
	padding-top: 2rem;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	font-size: 0.875rem;
	color: var(--color-text-subtle);
	text-align: center;
}

@media (min-width: 768px) {
	.footer-main {
		grid-template-columns: 2fr 1fr 1fr;
	}
	.footer-bottom {
		flex-direction: row;
		text-align: left;
	}
}
</style>

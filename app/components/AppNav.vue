<script setup lang="ts">
// Clean progressive navigation component
</script>

<template>
	<nav
		class="site-nav"
		aria-label="Main Navigation"
	>
		<div class="nav-container container-page">
			<a
				href="#"
				class="nav-brand"
			>
				<img
					src="/logo.svg"
					alt="Momentum Birth &amp; Rebirth"
					width="38"
					height="38"
					class="brand-logo"
				>
				<span class="brand-text">Momentum Birth</span>
			</a>

			<!-- Desktop Links -->
			<div class="nav-links">
				<a
					href="#about"
					class="nav-link"
				>About</a>
				<a
					href="#what-i-offer"
					class="nav-link"
				>What I Offer</a>
				<a
					href="#contact"
					class="nav-link"
				>Contact</a>
			</div>

			<div class="nav-actions">
				<a
					href="#contact"
					class="btn-pill btn-primary btn-nav"
				>
					Book Consultation
				</a>

				<!-- CSS-only mobile hamburger toggle (works 100% without JavaScript) -->
				<input
					id="nav-toggle"
					type="checkbox"
					class="nav-toggle-input"
					aria-label="Toggle navigation menu"
				>
				<label
					for="nav-toggle"
					class="mobile-toggle"
				>
					<span class="hamburger" />
				</label>

				<!-- Mobile Dropdown (toggled via CSS :checked) -->
				<div class="mobile-menu">
					<a
						href="#about"
						class="mobile-link"
					>About</a>
					<a
						href="#what-i-offer"
						class="mobile-link"
					>What I Offer</a>
					<a
						href="#contact"
						class="mobile-link"
					>Contact</a>
					<a
						href="#contact"
						class="btn-pill btn-primary mobile-cta"
					>
						Book Consultation
					</a>
				</div>
			</div>
		</div>
	</nav>
</template>

<style scoped>
.site-nav {
	position: sticky;
	top: 0;
	z-index: 100;
	background: rgba(239, 236, 229, 0.88);
	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);
	border-bottom: 1px solid var(--color-border-subtle);
	padding-block: 0.85rem;
	transition: background 0.3s ease;
}

.nav-container {
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
}

.nav-brand {
	display: flex;
	align-items: center;
	gap: 0.75rem;
	text-decoration: none;
}

.brand-logo {
	width: 38px;
	height: 38px;
	object-fit: contain;
}

.brand-text {
	font-family: var(--font-serif);
	font-size: 1.35rem;
	font-weight: 600;
	color: var(--color-brand-plum);
	letter-spacing: -0.01em;
}

.nav-links {
	display: none;
	align-items: center;
	gap: 2rem;
}

.nav-link {
	font-family: var(--font-sans);
	font-size: 0.95rem;
	font-weight: 500;
	color: var(--color-text-main);
	text-decoration: none;
	position: relative;
	transition: color 0.2s ease;
}

.nav-link:hover {
	color: var(--color-brand-plum);
}

.nav-actions {
	display: flex;
	align-items: center;
	gap: 1rem;
}

.btn-nav {
	padding: 0.6rem 1.35rem;
	font-size: 0.875rem;
}

/* Hidden checkbox for zero-JS toggle */
.nav-toggle-input {
	position: absolute;
	opacity: 0;
	pointer-events: none;
}

.mobile-toggle {
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	padding: 0.5rem;
	user-select: none;
}

.hamburger {
	display: block;
	width: 22px;
	height: 2px;
	background-color: var(--color-text-main);
	position: relative;
	transition: background-color 0.2s ease;
}

.hamburger::before,
.hamburger::after {
	content: "";
	position: absolute;
	width: 22px;
	height: 2px;
	background-color: var(--color-text-main);
	transition: transform 0.2s ease, top 0.2s ease, bottom 0.2s ease;
}

.hamburger::before {
	top: -7px;
}

.hamburger::after {
	bottom: -7px;
}

/* Pure CSS menu drawer */
.mobile-menu {
	display: none;
	position: absolute;
	top: calc(100% + 0.85rem);
	left: calc(-1 * var(--site-padding));
	right: calc(-1 * var(--site-padding));
	flex-direction: column;
	gap: 1.25rem;
	padding: 1.5rem var(--site-padding);
	background: var(--color-bg-card);
	border-bottom: 1px solid var(--color-border-subtle);
	box-shadow: var(--shadow-card);
}

.nav-toggle-input:checked ~ .mobile-menu {
	display: flex;
}

.nav-toggle-input:checked + .mobile-toggle .hamburger {
	background-color: transparent;
}

.nav-toggle-input:checked + .mobile-toggle .hamburger::before {
	transform: translateY(7px) rotate(45deg);
}

.nav-toggle-input:checked + .mobile-toggle .hamburger::after {
	transform: translateY(-7px) rotate(-45deg);
}

.mobile-link {
	font-size: 1.1rem;
	font-weight: 500;
	color: var(--color-text-main);
}

.mobile-cta {
	text-align: center;
	margin-top: 0.5rem;
}

@media (min-width: 768px) {
	.nav-links {
		display: flex;
	}
	.mobile-toggle {
		display: none;
	}
	.mobile-menu {
		display: none !important;
	}
}
</style>

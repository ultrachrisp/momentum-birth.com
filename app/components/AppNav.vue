<script setup lang="ts">
const isMenuOpen = ref(false);

const toggleMenu = () => {
	isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
	isMenuOpen.value = false;
};
</script>

<template>
	<nav
		class="site-nav"
		aria-label="Main Navigation"
	>
		<div class="nav-container container-page">
			<NuxtLink
				to="/"
				class="nav-brand"
				@click="closeMenu"
			>
				<img
					src="/logo.svg"
					alt="Momentum Birth &amp; Rebirth"
					width="38"
					height="38"
					class="brand-logo"
				>
				<span class="brand-text">Momentum Birth</span>
			</NuxtLink>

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

				<!-- Mobile toggle button -->
				<button
					class="mobile-toggle"
					type="button"
					:aria-expanded="isMenuOpen"
					aria-label="Toggle navigation menu"
					@click="toggleMenu"
				>
					<span :class="['hamburger', { 'is-active': isMenuOpen }]" />
				</button>
			</div>
		</div>

		<!-- Mobile Dropdown -->
		<div
			v-if="isMenuOpen"
			class="mobile-menu"
		>
			<a
				href="#about"
				class="mobile-link"
				@click="closeMenu"
			>About</a>
			<a
				href="#what-i-offer"
				class="mobile-link"
				@click="closeMenu"
			>What I Offer</a>
			<a
				href="#contact"
				class="mobile-link"
				@click="closeMenu"
			>Contact</a>
			<a
				href="#contact"
				class="btn-pill btn-primary mobile-cta"
				@click="closeMenu"
			>
				Book Consultation
			</a>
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

.mobile-toggle {
	display: flex;
	align-items: center;
	justify-content: center;
	background: transparent;
	border: none;
	cursor: pointer;
	padding: 0.5rem;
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
	transition: transform 0.2s ease;
}

.hamburger::before {
	top: -7px;
}

.hamburger::after {
	bottom: -7px;
}

.hamburger.is-active {
	background-color: transparent;
}

.hamburger.is-active::before {
	transform: translateY(7px) rotate(45deg);
}

.hamburger.is-active::after {
	transform: translateY(-7px) rotate(-45deg);
}

.mobile-menu {
	display: flex;
	flex-direction: column;
	gap: 1.25rem;
	padding: 1.5rem var(--site-padding);
	background: var(--color-bg-card);
	border-bottom: 1px solid var(--color-border-subtle);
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
		display: none;
	}
}
</style>

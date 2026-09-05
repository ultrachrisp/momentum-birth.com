<script setup lang="ts"></script>

<template>
	<section
		class="pillars-section container-page"
		aria-label="Core Doula Pillars"
	>
		<div class="pillars-grid">
			<ServiceIcon
				src="/pre-birth.svg"
				alt="Pre-birth preparation icon"
				title="Pre-Birth"
				description="Birth mapping, education & compassionate coaching"
			/>
			<ServiceIcon
				src="/birth.svg"
				alt="Labor & delivery icon"
				title="Labor & Delivery"
				description="Continuous presence & physical comfort during birth"
			/>
			<ServiceIcon
				src="/post-birth.svg"
				alt="Postpartum support icon"
				title="Postpartum"
				description="Nurturing check-ins, recovery & newborn care"
			/>
		</div>
	</section>
</template>

<style scoped>
.pillars-section {
	margin-block: 2.5rem 3.5rem;
}

.pillars-grid {
	display: flex;
	justify-content: center;
	align-items: stretch;
	flex-wrap: wrap;
	gap: 1.25rem;
}
</style>

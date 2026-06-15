<script setup lang="ts"></script>

<template>
	<div>
		<section>
			<ServiceIcon
				src="/pre-birth.svg"
				alt="pre-birth icon"
				title="Pre-birth"
				description="Planning the birth as well as coaching"
			/>
			<ServiceIcon
				src="/birth.svg"
				alt="birth icon"
				title="Labor & delivery"
				description="Continous preseces & supporting during the birth"
			/>
			<ServiceIcon
				src="/post-birth.svg"
				alt="post-birth icon"
				title="Postpartum"
				description="Check-ins & baby support"
			/>
		</section>
	</div>
</template>

<style scoped>
div {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1em;
}

section {
  display: flex;
  justify-content: space-around;
  width: clamp(320px, 100vw - 2.4rem, 1200px);
  flex-wrap: wrap;
  gap: 1em;
}

section>* {
  flex: 1 0 auto;
}
</style>

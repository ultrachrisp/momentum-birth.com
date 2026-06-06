<template>
	<section>
		<div class="container">
			<div>
				<h1>Support for you in your birth journey</h1>
				<p>
					Supporting & assiting you as you transition into this new phase of
					life. Supporting & assiting you as you transition into this new phase
					of life.
				</p>
			</div>
			<div>
				<div class="frame">
					<img
						alt="Tiffany"
						src="~/assets/img/profile.jpg"
					>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
h1 {
  font-size: 4rem;
  line-height: 4.2rem;
  font-weight: 400;
  margin-bottom: 2rem;
}

section {
  display: flex;
  justify-content: center;
  align-items: center;
}

section>div {
  padding: 1rem 2rem;
  border-radius: 5rem 5rem 0 0;
  width: clamp(320px, 100vw - 2.4rem, 1200px);
}

.container {
  background-image: linear-gradient(to bottom,
      var(--color-brand-primary-fade),
      var(--color-brand-primary));
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  >div {
    flex: 1;
  }

  img {
    border-radius: 50% 50% 0 0;
    border: 3px solid var(--color-brand-secondary);
    box-shadow: 0px 5px 10px grey;
    width: clamp(var(--min-width), 60vw, 75vw);
  }
}

.frame {
  border-radius: 50% 50% 0 0;
  border: 3px solid var(--color-brand-secondary);
  padding: 7px;
}

@media only screen and (min-width: 810px) {
  .container {
    flex-direction: row;
  }
}
</style>

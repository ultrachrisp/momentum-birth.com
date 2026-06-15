<template>
	<section class="sec">
		<div class="wrap">
			<div class="img">
				<div class="img-wrap">
					<ImageWithFrame src="/profile.jpg" />
				</div>
			</div>

			<div class="txt">
				<p>
					I’m passionate about supporting families and view childbirth as a
					powerful rite of passage. Every woman deserves the companionship of
					someone who can educate, empower, and nurture her during this
					transformative time. There's nothing more extraordinary than the
					moment a new life begins—and with it, a new mother or father is also
					born. Welcoming a sibling into the family is equally precious, marking
					another beautiful milestone.
				</p>
				<p>
					As your doula, I'm dedicated to helping you prepare for your birth
					journey, offering continuous emotional and physical support during
					labor, and guiding you through the weeks that follow as you process
					and decompress.
				</p>
				<p>
					When I moved to the Netherlands from South Africa, COVID hit just two
					months later. It made me reflect deeply on how I wanted to spend the
					rest of my life. I’ve always been drawn to childbirth and women’s
					health, initially considering a role as a Kraamzorg (postpartum
					nurse). However, with my background in the healing arts—Shiatsu and
					pregnancy massage—I was thrilled to discover Doula training in English
					in Amsterdam, since my Dutch was not at the level that was needed to
					take the Kraamzorg course.
				</p>
				<!-- <p> -->
				<!--   I had a doula during my first birth in South Africa who kept me -->
				<!--   grounded, cheered me on, and helped me find my voice. That experience -->
				<!--   made me realize just how invaluable the presence of a doula can be. -->
				<!--   We're trained not only in the physiology of birth but in how our -->
				<!--   support directly impacts outcomes and satisfaction during this -->
				<!--   life-changing event. -->
				<!-- </p> -->
				<!-- <p> -->
				<!--   If you're looking for a certified doula (birth coach) to offer -->
				<!--   personalized support tailored to your needs and preferences, I’d love -->
				<!--   to help. Whether you’re a first-time mom, seeking a more positive -->
				<!--   birth experience, navigating the Dutch maternity system as an expat, -->
				<!--   or preparing to become a single parent, I’m here to walk alongside -->
				<!--   you. -->
				<!-- </p> -->
				<!-- <p> -->
				<!--   Let’s connect for a free 45-minute consultation. My mission is that -->
				<!--   when you reflect back on your birth experience you felt empowered, -->
				<!--   supported and heard so you can look back on your baby’s birthday with -->
				<!--   pride and joy. -->
				<!-- </p> -->
			</div>
		</div>
	</section>
</template>

<style scoped>
/* .about { */
/* 	background-color: var(--color-about); */
/* 	border-radius: 5rem; */
/* 	color: white; */
/* 	padding-left: 2rem; */
/* 	border-color: antiquewhite; */
/* } */

.sec {
    display: flex;
    justify-content: center;
    align-items: center;
}

.wrap {
    width: clamp(320px, 100vw - 2.4rem, 1200px);
    display: flex;
    flex-direction: column;
    /* padding: 1rem; */
    background-color: brown;
    gap: 3rem;
}

.img {
    padding: 2rem;

    flex: 1;
    overflow: visible;
    position: inherit;

    .img-wrap {
        position: initial;
        margin: 0 auto;
        inset: 0;
    }
}

.txt {
    padding: 2rem;
    flex: 1;
    color: white;
}

@media only screen and (min-width: 810px) {
    .wrap {
        flex-direction: row;
    }
}

@media only screen and (min-width: 1200px) {
    .img {
        padding: 2rem;

        flex: 1 1 auto;
        overflow: visible;
        position: relative;

        .img-wrap {
            position: absolute;
            margin: 0 auto;
            inset: -50px;
            width: 80%;
        }
    }
}
</style>

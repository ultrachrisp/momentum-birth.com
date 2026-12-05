import type { SiteContent } from "./types";

export const en: SiteContent = {
	meta: {
		title: "Momentum-Birth | Doula Support in Amsterdam & Almere",
		description:
			"Warm, continuous doula care, Spinning Babies® support, and Shiatsu perinatal bodywork in Amsterdam, Almere, and the Amsterdam metropolitan area.",
	},
	brand: {
		name: "Momentum-Birth",
		tagline: "Doula Care & Perinatal Bodywork",
	},
	nav: {
		links: [
			{ label: "Dutch Birth Care", href: "#dutch-care" },
			{ label: "Your Journey", href: "#journey" },
			{ label: "Meet Tiffany", href: "#about" },
			{ label: "FAQ", href: "#faq" },
		],
		ctaLabel: "Book a Free Chat",
		menuOpenLabel: "Open navigation menu",
		menuCloseLabel: "Close navigation menu",
	},
	hero: {
		eyebrow: "Amsterdam & Almere • Amsterdam Metropolitan Area",
		headline:
			"A calm, steady hand beside you through pregnancy, birth, and beyond",
		description:
			"Childbirth is a profound transition—and you were never meant to navigate it feeling rushed or alone. I offer warm, continuous doula companionship and gentle Shiatsu bodywork so you feel grounded, informed, and deeply supported on your own terms.",
		primaryCta: "Book a Free 45-Min Chat",
		secondaryCta: "Walk Through the Journey",
		reassuranceNote:
			"In-person & virtual birth support • Complimentary 45-minute discovery chat",
		portraitAlt:
			"Portrait of Tiffany, Certified Doula and Perinatal Bodyworker",
		portraitCaption: "Tiffany — Certified Doula & Shiatsu Bodyworker",
	},
	dutchCare: {
		eyebrow: "Alongside Your Dutch Care Team",
		title: "How a doula complements midwifery care in the Netherlands",
		intro:
			"The Dutch maternity system offers wonderful clinical care through your verloskundige (midwife), hospital team, and kraamzorg. Yet midwives rotate shifts and focus on medical safety—leaving an emotional and continuous gap that a doula gently fills.",
		pillars: [
			{
				eyebrow: "Continuity",
				title: "One familiar face from first wave to first hold",
				body: "Whether you give birth at home, poliklinisch, or in hospital, I stay beside you through every shift change—knowing your story, your hopes, and what helps you soften.",
			},
			{
				eyebrow: "Embodied Relief",
				title: "Grounded touch & Shiatsu bodywork",
				body: "Drawing on years of Shiatsu, pregnancy massage, and Spinning Babies® techniques, I use rhythmic breath, counter-pressure, and gentle movement to ease intensity and calm your nervous system.",
			},
			{
				eyebrow: "Partnership",
				title: "Steady support for your birth partner too",
				body: "A doula never replaces your partner—I empower them. With gentle cues and hands-on comfort techniques, your partner can stay present and confident instead of worrying about what to do next.",
			},
		],
	},
	journey: {
		eyebrow: "Walking Beside You",
		title: "Support shaped around every chapter of your birth journey",
		intro:
			"Every family arrives with its own rhythm, questions, and cultural traditions. Rather than fitting you into a rigid checklist, we move together through three unhurried chapters—tailored to your preferences.",
		chapters: [
			{
				id: "prenatal",
				chapterLabel: "Chapter I • Before Birth",
				title: "Preparing mind, body, and partner in confidence",
				lead: "Quiet the noise and replace uncertainty with calm, practical trust in your body and your choices.",
				paragraphs: [
					"Pregnancy often brings a mix of wonder and late-night questions—especially if you are preparing for your first birth or navigating the Dutch maternity system far from family. Together, we take unhurried time to explore how physiological birth works, unpack any fears, and map out preferences that feel genuinely yours.",
					"We also practice breathing, Spinning Babies® biomechanics, and hands-on comfort measures with your birth partner so you both walk toward your due date feeling connected and prepared—whatever path labor takes.",
				],
				detailsSummary: "What is practically included in prenatal care",
				inclusions: [
					"2–3 unhurried prenatal sessions (90 minutes each, in your home or online)",
					"Personalised birth mapping & preference exploration",
					"Guidance on Dutch birth settings (home, poliklinisch, hospital) and Kraamzorg",
					"Partner coaching with Spinning Babies® positioning & counter-pressure techniques",
					"Ongoing WhatsApp and phone check-ins as questions arise",
				],
				imageAlt:
					"Expectant mother in a warm oatmeal sweater resting her hands gently on her belly beside a sunlit window",
			},
			{
				id: "labor",
				chapterLabel: "Chapter II • Labor & Birth",
				title: "Held through every wave with unwavering presence",
				lead: "From the quiet stirrings of early labor to the tender stillness of the golden hour, you are never left to wonder what comes next.",
				paragraphs: [
					"When labor begins, I join you as soon as you feel ready—protecting the calm of your space at home and accompanying you seamlessly if you move to a hospital.",
					"Through every surge, I offer continuous bedside anchoring: warm Shiatsu acupressure, counter-pressure, breath rhythm, gentle environment-setting, and calm reminders of your options so you can stay deeply inward while feeling safe and heard.",
				],
				detailsSummary: "What is practically included in labor & birth support",
				inclusions: [
					"24/7 on-call availability from 37 weeks until your baby arrives",
					"Continuous, unbroken in-person support at home and/or hospital",
					"Shiatsu acupressure, massage, physiological positioning, and breath guidance",
					"Gentle advocacy, calm communication, and partner reassurance",
					"Immediate postpartum golden-hour holding & initial feeding support",
				],
				imageAlt:
					"Close-up of a doula's steady hands warmly holding and comforting a mother's hand in soft golden bedside lamplight",
			},
			{
				id: "postpartum",
				chapterLabel: "Chapter III • The Fourth Trimester",
				title: "Nurturing your recovery and tender rebirth",
				lead: "When a baby is born, a mother is born too—and those first weeks deserve just as much warmth and care.",
				paragraphs: [
					"In the hazy, sacred days after birth, our focus turns gently toward replenishing you. While Kraamzorg looks after daily checks and household flow, our postpartum visits create quiet space to decompress your birth story at your own pace.",
					"With restorative Shiatsu touch, a warming cup of herbal tea, and unhurried conversation, I help you integrate your experience, settle into newborn rhythms, and feel genuinely held during your fourth trimester.",
				],
				detailsSummary: "What is practically included in postpartum nurture",
				inclusions: [
					"1–2 nourishing in-home postpartum visits (2 hours each)",
					"Unhurried birth story debriefing and emotional decompression",
					"Restorative Shiatsu bodywork & warming postpartum tea",
					"Gentle newborn soothing cues and recovery guidance",
					"Warm text & phone check-ins throughout your early fourth trimester",
				],
				imageAlt:
					"Peaceful new mother cradling her sleeping newborn baby in a warm oatmeal linen swaddle beside a sunlit window",
			},
		],
		quote: {
			text: "I hold a space for you to be fully seen, heard, and supported—this is when your birth journey truly flourishes.",
			attribution: "Tiffany • Certified Doula & Perinatal Bodyworker",
		},
	},
	about: {
		eyebrow: "Meet Your Doula",
		title: "Holding space for your transformation",
		paragraphs: [
			"I am deeply passionate about walking alongside growing families and see childbirth as an extraordinary rite of passage. Every expectant mother deserves the steady companionship of someone who listens without judgement, nurtures her body, and helps her trust her own voice.",
			"When I moved to the Netherlands from South Africa, COVID arrived just two months later—inviting a quiet pause to reflect on how I wanted to spend my life. Drawn to maternal care and grounded in years of healing bodywork—including Shiatsu, pregnancy massage, and Spinning Babies® physiological birth training—I became a certified English-speaking doula.",
			"At my own first birth in South Africa, having a doula kept me anchored, cheered me through intense moments, and helped me feel truly seen. That experience showed me how transformative continuous care is. Today, whether you are welcoming your first baby, navigating Dutch maternity care as an expat, or preparing to meet a sibling, I am honoured to walk beside you.",
		],
		spinningBabies: {
			label: "Certified Practitioner",
			title: "Spinning Babies® Certified",
			description:
				"Trained in Spinning Babies® physiological techniques—using gentle balance, gravity, and movement to create space for baby and support smoother, more comfortable labor.",
			linkText: "Learn about Spinning Babies®",
			url: "https://www.spinningbabies.com/",
		},
		credentials: [
			"Certified Doula (Amsterdam)",
			"Spinning Babies® Certified",
			"Shiatsu & Pregnancy Bodywork",
			"English-Speaking Dutch Care Guide",
		],
		ctaLabel: "Meet Over a Free 45-Min Chat",
	},
	process: {
		eyebrow: "How We Begin",
		title: "Three simple, unhurried steps",
		intro:
			"Choosing who stands beside you at your birth is deeply personal. We keep the process warm, transparent, and completely pressure-free.",
		steps: [
			{
				number: "01",
				title: "A complimentary 45-minute chat",
				description:
					"We meet over a warm cup of tea or a video call to hear your story, answer your questions, and feel whether our connection is the right fit.",
			},
			{
				number: "02",
				title: "Preparation tailored to you",
				description:
					"We shape prenatal sessions around your hopes, your birth partner, and the practicalities of giving birth in the Netherlands.",
			},
			{
				number: "03",
				title: "Continuous care through birth & beyond",
				description:
					"From 37 weeks on-call through labor, delivery, and tender fourth-trimester visits, you have one steady companion walking with your family.",
			},
		],
	},
	faq: {
		eyebrow: "Questions Answered",
		title: "Things expectant parents often ask",
		intro:
			"If something is on your mind that isn't covered below, please bring it to our free discovery chat—no question is too small.",
		items: [
			{
				question: "Where do you offer in-person doula support?",
				answer:
					"I attend births and offer in-home prenatal and postpartum visits across Amsterdam, Almere, and the Amsterdam metropolitan area. Virtual birth preparation and coaching sessions are also available anywhere in the Netherlands and worldwide.",
			},
			{
				question:
					"How do you work alongside my Dutch midwife (verloskundige) and partner?",
				answer:
					"Doula care is completely complementary to clinical care. Your midwife or OB-GYN focuses on the medical wellbeing of you and your baby, while I focus continuously on your emotional calm, physical comfort, and environment—working in warm harmony with your medical team and helping your partner feel confident and involved.",
			},
			{
				question:
					"What if my birth plan changes or I choose pain relief or a caesarean?",
				answer:
					"My support is completely judgement-free and adapts to whatever unfolds. Whether you plan a quiet home birth, choose an epidural in hospital, or welcome your baby via a gentle caesarean, I remain by your side to keep you grounded, informed, and cared for.",
			},
			{
				question: "When is the best time in pregnancy to get in touch?",
				answer:
					"Many families reach out during their second trimester (around 16–26 weeks), which gives us plenty of unhurried time to build trust and prepare together. That said, it is never too early—or too late—to connect; if you are further along, please reach out and we can check my availability around your due date.",
			},
		],
	},
	contact: {
		eyebrow: "Begin Your Journey",
		title: "Let’s share a warm, pressure-free conversation",
		description:
			"Whether you are in your first trimester or approaching your due date, I would love to hear how you are feeling and explore how I can support you and your partner.",
		ctaLabel: "Schedule Your Free 45-Min Chat",
		email: "info@momentum-birth.com",
		emailSubject: "Free 45-Min Doula Discovery Chat",
		locationNote:
			"In-person across Amsterdam, Almere & the Amsterdam metropolitan area • Virtual prep worldwide",
	},
	footer: {
		summary:
			"Warm, grounded doula care, Spinning Babies® support, and Shiatsu perinatal bodywork.",
		copyright: "Momentum-Birth",
		themeLabel: "Appearance",
		themeOptions: {
			system: "Auto",
			light: "Light",
			dark: "Candlelight",
		},
	},
};

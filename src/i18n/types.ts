export interface NavLink {
	label: string;
	href: string;
}

export interface CarePillar {
	eyebrow: string;
	title: string;
	body: string;
}

export interface JourneyChapter {
	id: "prenatal" | "labor" | "postpartum";
	chapterLabel: string;
	title: string;
	lead: string;
	paragraphs: string[];
	detailsSummary: string;
	inclusions: string[];
	imageAlt: string;
}

export interface ProcessStep {
	number: string;
	title: string;
	description: string;
}

export interface FaqItem {
	question: string;
	answer: string;
}

export interface SiteContent {
	meta: {
		title: string;
		description: string;
	};
	brand: {
		name: string;
		tagline: string;
	};
	nav: {
		links: NavLink[];
		ctaLabel: string;
		menuOpenLabel: string;
		menuCloseLabel: string;
	};
	hero: {
		eyebrow: string;
		headline: string;
		description: string;
		primaryCta: string;
		secondaryCta: string;
		reassuranceNote: string;
		portraitAlt: string;
		portraitCaption: string;
	};
	dutchCare: {
		eyebrow: string;
		title: string;
		intro: string;
		pillars: CarePillar[];
	};
	journey: {
		eyebrow: string;
		title: string;
		intro: string;
		chapters: JourneyChapter[];
		quote: {
			text: string;
			attribution: string;
		};
	};
	about: {
		eyebrow: string;
		title: string;
		paragraphs: string[];
		spinningBabies: {
			label: string;
			title: string;
			description: string;
			linkText: string;
			url: string;
		};
		credentials: string[];
		ctaLabel: string;
	};
	process: {
		eyebrow: string;
		title: string;
		intro: string;
		steps: ProcessStep[];
	};
	faq: {
		eyebrow: string;
		title: string;
		intro: string;
		items: FaqItem[];
	};
	contact: {
		eyebrow: string;
		title: string;
		description: string;
		ctaLabel: string;
		email: string;
		emailSubject: string;
		locationNote: string;
	};
	footer: {
		summary: string;
		copyright: string;
		themeLabel: string;
		themeOptions: {
			system: string;
			light: string;
			dark: string;
		};
	};
}

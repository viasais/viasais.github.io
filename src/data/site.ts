// ─────────────────────────────────────────────────────────────
// Edit everything about your site here. The page reads from this file.
// ─────────────────────────────────────────────────────────────

export const profile = {
	name: 'Nhat Minh',
	tagline: "I build things for the web.", // TODO: your one-line headline
	about:
		"Hi, I'm Nhat Minh. TODO: write two or three sentences about who you are, what you study or work on, and what you enjoy building.",
	github: 'https://github.com/viasais',
	email: '', // e.g. 'you@example.com' (leave empty to hide the mail icon)
	linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
};

export type Interest = { icon: string; label: string };

// Shown as gradient-bordered tiles in the About section.
export const interests: Interest[] = [
	{ icon: '💻', label: 'Web Dev' },
	{ icon: '🤖', label: 'AI / ML' },
	{ icon: '📚', label: 'Reading' },
	{ icon: '🎵', label: 'Music' },
	{ icon: '🏃', label: 'Fitness' },
	{ icon: '✈️', label: 'Travel' },
];

export type Experience = {
	role: string;
	org: string;
	period: string;
	points: string[];
};

export const experiences: Experience[] = [
	{
		role: 'TODO: Role title',
		org: 'Company / School',
		period: '2025 — Present',
		points: ['What you did, built or achieved.', 'Another highlight.'],
	},
	{
		role: 'TODO: Previous role',
		org: 'Organization',
		period: '2024 — 2025',
		points: ['What you did, built or achieved.'],
	},
];

export type Project = {
	title: string;
	category: string;
	description: string;
	tags?: string[];
	live?: string; // link to the running project
	repo?: string; // link to the source code
};

export const projects: Project[] = [
	{
		title: 'Personal Website',
		category: 'Portfolio',
		description: 'This site: a single-page portfolio built with Astro and deployed on GitHub Pages.',
		tags: ['Astro', 'TypeScript', 'CSS'],
		live: 'https://viasais.github.io',
		repo: 'https://github.com/viasais/viasais.github.io',
	},
	{
		title: 'TODO: Project name',
		category: 'Category',
		description: 'One sentence about what it does and what you built it with.',
		tags: ['Tag'],
		repo: 'https://github.com/viasais',
	},
];

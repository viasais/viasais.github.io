// ─────────────────────────────────────────────────────────────
// Edit everything about your site here. The page reads from this file.
// ─────────────────────────────────────────────────────────────

export const profile = {
	name: 'Institute for Advanced Research in AI ',
	tagline: ".", // TODO: your one-line headline
	about:
		"The.",
	github: 'https://github.com/nhatminh-07',
	email: 'tranngocnhatminh07@gmail.com', // e.g. 'you@example.com' (leave empty to hide the mail icon)
	linkedin: 'https://www.linkedin.com/in/nhat-minh-tran-ngoc-1b90642a9/', // e.g. 'https://www.linkedin.com/in/your-name'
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

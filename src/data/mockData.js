// Function to create a simple text-based SVG logo as Data URI
export const createLogo = (text, textColor) => {
	const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100' height='100' fill='#201F1F'/><text x='50' y='50' font-family='sans-serif' font-weight='bold' font-size='28' fill='${textColor}' text-anchor='middle' dominant-baseline='middle'>${text}</text></svg>`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const teamsData = [
	{ id: 1, name: "", short: "", logo: "", wins: 0, losses: 0 },
	{ id: 2, name: "", short: "", logo: "", wins: 0, losses: 0 },
	{ id: 3, name: "", short: "", logo: "", wins: 0, losses: 0 },
	{ id: 4, name: "", short: "", logo: "", wins: 0, losses: 0 },
];

export const matchHistory = [];

// Semi-Finals and Grand Final only
export const bracketData = {
	rounds: [
		{
			title: "Semi-Finals",
			matches: [
				{
					id: "M1",
					t1: null,
					t2: null,
					s1: null,
					s2: null,
					winner: null,
				},
				{
					id: "M2",
					t1: null,
					t2: null,
					s1: null,
					s2: null,
					winner: null,
				},
			],
		},
		{
			title: "Grand Final",
			matches: [
				{
					id: "M3",
					t1: null,
					t2: null,
					s1: null,
					s2: null,
					winner: null,
				},
			],
		},
	],
};

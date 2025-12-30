export type Model = {
	value: string;
	name: string;
	description: string;
	credits: number;
	provider: string;
};

export const models: Model[] = [
	// --- Google Gemini / Imagen Series ---
	{
		value: "google/gemini-2.5-flash-image",
		name: "Nano Banana",
		description: "Google's Standard Generation Model",
		credits: 3,
		provider: "google",
	},
	{
		value: "google/gemini-3-pro-image",
		name: "Nano Banana Pro",
		description: "Google's Flagship Generation Model",
		credits: 3,
		provider: "google",
	},

	// --- OpenAI Series ---
	{
		value: "openai-gpt-image-1.5",
		name: "OpenAI GPT Image 1.5",
		description: "OpenAI's Flagship Image Model",
		credits: 6,
		provider: "openai",
	},

	// --- Other Top Provider (Flux/Midjourney) ---
	{
		value: "flux-2.1-ultra",
		name: "Flux 2.1 Ultra",
		description: "Industry-Leading Photorealism Model",
		credits: 4,
		provider: "openai",
	},
];

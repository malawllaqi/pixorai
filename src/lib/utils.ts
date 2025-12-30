import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

type GetProviderOpts = {
	provider: string;
	opts: {
		aspectRatio: string;
		quality?: string;
	};
};

export function getProviderOpts({ provider, opts }: GetProviderOpts) {
	switch (provider) {
		case "google":
			return {
				google: {
					imageConfig: {
						aspectRatio: opts.aspectRatio,
						imageSize: opts.quality,
					},
				},
			};

		default:
			return null;
	}
}

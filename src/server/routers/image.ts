import { ORPCError } from "@orpc/client";
import { generateText } from "ai";
import { z } from "zod";
import type { ProviderOpts } from "@/lib/types";
import { models } from "@/modules/image/models";
import { protectedProcedure } from "../orpc";

const create = protectedProcedure
	.input(
		z.object({
			prompt: z.string(),
			model: z.object({
				provider: z.string(),
				value: z.string(),
			}),
			aspectRatio: z.string().default("16:9"),
		})
	)
	.handler(async ({ input }) => {
		const model = models.find((m) => m.value === input.model.value);
		if (!model) {
			throw new ORPCError("BAD_REQUEST", { message: "Model is not supported" });
		}

		const options = getProviderOpts({
			provider: input.model.provider,
			opts: {
				aspectRatio: input.aspectRatio,
				// quality: "1k",
			},
		});

		const result = await generateText({
			model: model.value,
			providerOptions: options ? { ...options } : {},
			prompt: input.prompt,
			// size: "1024x1024",
		});

		const images = result.files;

		return images;
	});

export const imageRouter = {
	create,
};

export function getProviderOpts({ provider, opts }: ProviderOpts) {
	switch (provider) {
		case "google":
			return {
				google: {
					imageConfig: {
						aspectRatio: opts.aspectRatio,
						// imageSize: opts.quality,
					},
				},
			};

		default:
			return null;
	}
}

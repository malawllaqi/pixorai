import { z } from "zod";
import type { Model } from "./models";

export const createImageSchema = z.object({
	prompt: z.string(),
	size: z.string().optional(),
	files: z
		.array(z.custom<File>())
		.max(2, "Please select up to 2 files")
		.refine((files) => files.every((file) => file.size <= 5 * 1024 * 1024), {
			message: "File size must be less than 5MB",
			path: ["files"],
		})
		.optional(),
	model: z.custom<Model>(),
	n: z.string().optional(),
	ratio: z.string(),
});

export type CreateImageSchema = z.infer<typeof createImageSchema>;

import { formOptions } from "@tanstack/react-form";
import type z from "zod";
import { models } from "../../models";
import { createImageSchema } from "../../schema";

export const defaultValues: z.infer<typeof createImageSchema> = {
	prompt: "",
	model: models[0],
	n: "1",
	ratio: "16:9",
};

export const imageFormOpts = formOptions({
	defaultValues,
	validators: {
		onSubmit: createImageSchema,
	},
});

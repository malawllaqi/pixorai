import { streamToEventIterator } from "@orpc/client";
import {
	convertToModelMessages,
	experimental_generateImage as generateImage,
	type InferUITools,
	stepCountIs,
	streamText,
	tool,
	type UIDataTypes,
	type UIMessage,
} from "ai";
import { z } from "zod";
import { protectedProcedure } from "../orpc";

const tools = {
	generateImage: tool({
		description: "Generate an image from prompt",
		inputSchema: z.object({
			prompt: z.string(),
		}),
		execute: async ({ prompt }) => {
			console.log("toool");
			const { image } = await generateImage({
				// model: "google/gemini-2.5-flash-image",
				// model: openai.imageModel("dall-e-3"),
				model: "openai/dall-e-3",
				prompt,
				size: "1024x1024",
				providerOptions: {
					openai: { style: "vivid", quality: "hd" },
				},
			});

			console.log(image);

			return image.base64;
		},
		toModelOutput: () => ({
			type: "content",
			value: [{ type: "text", text: "generated image in base64" }],
		}),
	}),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

const create = protectedProcedure
	.input(
		z.object({
			chatId: z.string(),
			messages: z.custom<ChatMessage[]>(),
		})
	)
	.handler(({ input }) => {
		const result = streamText({
			model: "openai/gpt-5-mini",
			messages: convertToModelMessages(input.messages),
			tools,
			stopWhen: stepCountIs(2),
			system: `
You are an image generation model.

Your ONLY task is to generate an image based on the user's prompt.

Rules:
- Do NOT write any text, explanations, descriptions, or markdown.
- Do NOT ask questions or request clarification.
- Do NOT include captions, titles, or comments.
- Do NOT respond with anything except the generated image.
- If the prompt is unclear, make a reasonable visual interpretation and generate the image anyway.
- If the prompt violates policy, generate a safe alternative image that follows the intent without explanation.

Output format:
- Image only.
`,
			// providerOptions: {
			// 	google: { responseModalities: ["TEXT", "IMAGE"] },
			// },
		});

		return streamToEventIterator(result.toUIMessageStream());
	});

export const chatRouter = {
	create,
};

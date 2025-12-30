"use client";
import { useChat } from "@ai-sdk/react";
import { eventIteratorToUnproxiedDataStream } from "@orpc/client";
import { CopyIcon, GlobeIcon, RefreshCcwIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
	Conversation,
	ConversationContent,
	ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Loader } from "@/components/ai-elements/loader";
import {
	Message,
	MessageAction,
	MessageActions,
	MessageContent,
	MessageResponse,
} from "@/components/ai-elements/message";
import {
	PromptInput,
	PromptInputActionAddAttachments,
	PromptInputActionMenu,
	PromptInputActionMenuContent,
	PromptInputActionMenuTrigger,
	PromptInputAttachment,
	PromptInputAttachments,
	PromptInputBody,
	PromptInputButton,
	PromptInputFooter,
	PromptInputHeader,
	type PromptInputMessage,
	PromptInputSelect,
	PromptInputSelectContent,
	PromptInputSelectItem,
	PromptInputSelectTrigger,
	PromptInputSelectValue,
	PromptInputSubmit,
	PromptInputTextarea,
	PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import {
	Reasoning,
	ReasoningContent,
	ReasoningTrigger,
} from "@/components/ai-elements/reasoning";
import {
	Source,
	Sources,
	SourcesContent,
	SourcesTrigger,
} from "@/components/ai-elements/sources";
import { client } from "@/lib/client";
import type { ChatMessage } from "@/server/routers/chat";
import { ChatEmptyState } from "./chat-empty";

const models = [
	{
		name: "GPT 4o",
		value: "openai/gpt-4o",
	},
	{
		name: "Deepseek R1",
		value: "deepseek/deepseek-r1",
	},
];
export const ChatBot = () => {
	const { t } = useTranslation();
	const [input, setInput] = useState("");
	const [model, setModel] = useState<string>(models[0].value);
	const [webSearch, setWebSearch] = useState(false);
	const { messages, sendMessage, status, regenerate } = useChat<ChatMessage>({
		transport: {
			async sendMessages(options) {
				return eventIteratorToUnproxiedDataStream(
					await client.chat.create(
						{
							chatId: options.chatId,
							messages: options.messages,
						},
						{ signal: options.abortSignal }
					)
				);
			},
			reconnectToStream(_options) {
				throw new Error("Unsupported");
			},
		},
	});
	const handleSubmit = (message: PromptInputMessage) => {
		const hasText = Boolean(message.text);
		const hasAttachments = Boolean(message.files?.length);
		if (!(hasText || hasAttachments)) {
			return;
		}
		sendMessage(
			{
				text: message.text || "Sent with attachments",
				files: message.files,
			},
			{
				body: {
					model,
					webSearch,
				},
			}
		);
		setInput("");
	};
	return (
		// <div className="relative mx-auto size-full h-[calc(100vh-4rem)] max-w-4xl p-6">
		// <div className="relative mx-auto size-full h-screen max-w-4xl p-6">
		<div className="relative size-full h-screen">
			<div className="flex h-full flex-col">
				<Conversation className="h-full">
					{messages.length < 1 ? <ChatEmptyState /> : null}
					<ConversationContent className="mx-auto max-w-4xl p-6">
						{messages.map((message) => (
							<div key={message.id}>
								{message.role === "assistant" &&
									message.parts.filter((part) => part.type === "source-url")
										.length > 0 && (
										<Sources>
											<SourcesTrigger
												count={
													message.parts.filter(
														(part) => part.type === "source-url"
													).length
												}
											/>
											{message.parts
												.filter((part) => part.type === "source-url")
												.map((part, i) => (
													<SourcesContent key={`${message.id}-${i}`}>
														<Source
															href={part.url}
															key={`${message.id}-${i}`}
															title={part.url}
														/>
													</SourcesContent>
												))}
										</Sources>
									)}
								{message.parts.map((part, i) => {
									switch (part.type) {
										case "text":
											return (
												<Message from={message.role} key={`${message.id}-${i}`}>
													<MessageContent>
														<MessageResponse>{part.text}</MessageResponse>
													</MessageContent>
													{message.role === "assistant" &&
														i === messages.length - 1 && (
															<MessageActions>
																<MessageAction
																	label="Retry"
																	onClick={() => regenerate()}
																>
																	<RefreshCcwIcon className="size-3" />
																</MessageAction>
																<MessageAction
																	label="Copy"
																	onClick={() =>
																		navigator.clipboard.writeText(part.text)
																	}
																>
																	<CopyIcon className="size-3" />
																</MessageAction>
															</MessageActions>
														)}
												</Message>
											);
										case "reasoning":
											return (
												<Reasoning
													className="w-full"
													isStreaming={
														status === "streaming" &&
														i === message.parts.length - 1 &&
														message.id === messages.at(-1)?.id
													}
													key={`${message.id}-${i}`}
												>
													<ReasoningTrigger />
													<ReasoningContent>{part.text}</ReasoningContent>
												</Reasoning>
											);
										case "tool-generateImage":
											switch (part.state) {
												case "input-streaming":
													return (
														<div
															className="mt-1 mb-2 rounded border border-zinc-700 bg-zinc-800/50 p-2"
															key={`${message.id}-${i}`}
														>
															<div className="text-sm text-zinc-500">
																Receiving image generation request...
															</div>
															<pre className="mt-1 text-xs text-zinc-600">
																{JSON.stringify(part.input, null, 2)}
															</pre>
														</div>
													);

												case "input-available":
													return (
														<div
															className="mt-1 mb-2 rounded border border-zinc-700 bg-zinc-800/50 p-2"
															key={`${message.id}-${i}`}
														>
															<div className="text-sm text-zinc-400">
																Generating image for: {part.input.prompt}
															</div>
														</div>
													);

												case "output-available":
													console.log(part);
													return (
														<div
															className="mt-1 mb-2 rounded border border-zinc-700 bg-zinc-800/50 p-2"
															key={`${message.id}-${i}`}
														>
															<div>
																<img
																	alt="Generated"
																	height={500}
																	src={`data:image/png;base64,${part.output}`}
																	width={500}
																/>
															</div>
														</div>
													);

												case "output-error":
													console.log(part);
													return (
														<div
															className="mt-1 mb-2 rounded border border-zinc-700 bg-zinc-800/50 p-2"
															key={`${message.id}-${i}`}
														>
															<div className="text-red-400 text-sm">
																Error: {part.errorText}
															</div>
														</div>
													);

												default:
													return null;
											}
										default:
											return null;
									}
								})}
							</div>
						))}
						{status === "submitted" && <Loader />}
					</ConversationContent>
					<ConversationScrollButton />
				</Conversation>
				<PromptInput
					className="mx-auto mt-4 max-w-4xl p-6"
					globalDrop
					multiple
					onSubmit={handleSubmit}
				>
					<PromptInputHeader>
						<PromptInputAttachments>
							{(attachment) => <PromptInputAttachment data={attachment} />}
						</PromptInputAttachments>
					</PromptInputHeader>
					<PromptInputBody>
						<PromptInputTextarea
							onChange={(e) => setInput(e.target.value)}
							placeholder={t("chat:input.placeholder")}
							value={input}
						/>
					</PromptInputBody>
					<PromptInputFooter>
						<PromptInputTools>
							<PromptInputActionMenu>
								<PromptInputActionMenuTrigger />
								<PromptInputActionMenuContent>
									<PromptInputActionAddAttachments />
								</PromptInputActionMenuContent>
							</PromptInputActionMenu>
							<PromptInputButton
								onClick={() => setWebSearch(!webSearch)}
								variant={webSearch ? "default" : "ghost"}
							>
								<GlobeIcon size={16} />
								<span>{t("chat:input.search")}</span>
							</PromptInputButton>
							<PromptInputSelect
								onValueChange={(value) => {
									setModel(value);
								}}
								value={model}
							>
								<PromptInputSelectTrigger>
									<PromptInputSelectValue />
								</PromptInputSelectTrigger>
								<PromptInputSelectContent>
									{models.map((m) => (
										<PromptInputSelectItem key={m.value} value={m.value}>
											{m.name}
										</PromptInputSelectItem>
									))}
								</PromptInputSelectContent>
							</PromptInputSelect>
						</PromptInputTools>
						<PromptInputSubmit disabled={!(input || status)} status={status} />
					</PromptInputFooter>
				</PromptInput>
			</div>
		</div>
	);
};

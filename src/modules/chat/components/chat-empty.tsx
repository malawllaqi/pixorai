"use client";

import {
	Code,
	FileText,
	Languages,
	Lightbulb,
	MessageSquare,
	PenTool,
	Sparkles,
} from "lucide-react";
import type React from "react";
import { Button } from "@/components/ui/button";

type QuickAction = {
	id: string;
	icon: React.ComponentType<{ size?: number; className?: string }>;
	title: string;
	description: string;
	prompt: string;
};

const quickActions: QuickAction[] = [
	{
		id: "summarize",
		icon: FileText,
		title: "Summarize",
		description: "Summarize text or documents",
		prompt:
			"Please summarize the following text/document and highlight the key points:",
	},
	{
		id: "translate",
		icon: Languages,
		title: "Translate",
		description: "Translate text between languages",
		prompt:
			"Please translate the following text (automatically detect the source language and ask for target language if needed):",
	},
	{
		id: "code-review",
		icon: Code,
		title: "Code Review",
		description: "Analyze and improve code",
		prompt:
			"Please conduct a code review for the following code. Analyze structure, performance, security and best practices:",
	},
	{
		id: "explain",
		icon: Lightbulb,
		title: "Explain",
		description: "Explain complex topics simply",
		prompt:
			"Please explain the following topic/concept in a clear and structured way:",
	},
	{
		id: "improve-writing",
		icon: PenTool,
		title: "Improve Writing",
		description: "Correct and improve text style",
		prompt:
			"Please improve the following text in terms of grammar, style and clarity:",
	},
	{
		id: "brainstorm",
		icon: MessageSquare,
		title: "Brainstorm",
		description: "Develop and structure ideas",
		prompt: "Let's brainstorm and structure ideas about the following topic:",
	},
];

type ChatEmptyStateProps = {
	onQuickAction?: (prompt: string) => void;
};

export function ChatEmptyState({ onQuickAction }: ChatEmptyStateProps) {
	const handleQuickAction = (action: QuickAction) => {
		if (onQuickAction) {
			onQuickAction(action.prompt);
		}
	};

	return (
		<div className="flex h-full flex-1 items-center justify-center p-8">
			<div className="w-full max-w-4xl text-center">
				<div className="glass-strong relative mx-auto mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl">
					<div className="absolute inset-0 bg-linear-to-br from-blue-500/20 to-purple-500/20" />
					<img
						alt="AI Assistant"
						className="relative z-10 h-14 w-14 object-contain"
						src="/ai.png"
					/>
				</div>

				<h3 className="mb-4 font-bold text-2xl">Welcome to Convex Chat</h3>

				<p className="mb-8 text-muted-foreground leading-relaxed">
					Start a new conversation to chat with various AI models through
					OpenRouter. Choose your preferred model and begin chatting!
				</p>

				{/* Quick Actions */}
				<div className="mb-6">
					<div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-3">
						{quickActions.map((action) => (
							<Button
								className="group flex h-auto cursor-pointer justify-start overflow-hidden rounded-lg border border-white/10 text-left transition-all duration-200 hover:border-white/20"
								key={action.id}
								onClick={() => handleQuickAction(action)}
								variant={"outline"}
							>
								<div className="flex items-center gap-2">
									<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-blue-500/20 to-purple-500/20 transition-all duration-200 group-hover:from-blue-500/30 group-hover:to-purple-500/30">
										<action.icon className="" size={16} />
									</div>
									<div className="min-w-0 flex-1">
										<h5 className="font-medium text-sm transition-colors duration-200">
											{action.title}
										</h5>
										<p className="mt-0.5 line-clamp-2 text-muted-foreground text-xs transition-colors duration-200">
											{action.description}
										</p>
									</div>
								</div>
							</Button>
						))}
					</div>
				</div>

				<div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
					<Sparkles size={16} />
					<span>Press Enter to send, Shift+Enter for new line</span>
				</div>
			</div>
		</div>
	);
}

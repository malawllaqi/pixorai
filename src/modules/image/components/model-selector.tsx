"use client";

import { ChevronDown } from "lucide-react";
import * as React from "react";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Model } from "../models";

type ModelSelectorProps = {
	value?: string;
	models: Model[];
	onValueChange?: (value: string) => void;
	disabled?: boolean;
};
export function ModelSelector({
	models,
	value,
	onValueChange,
	disabled,
}: ModelSelectorProps) {
	const [open, setOpen] = React.useState(false);
	// const [selectedModel, setSelectedModel] = React.useState<Model>(models[0]);
	const selectedModel = models.find((model) => model.id === value) || models[0];

	const handleSelect = (modelId: string) => {
		onValueChange?.(modelId);
		setOpen(false);
	};
	return (
		<Popover onOpenChange={setOpen} open={open}>
			<PopoverTrigger asChild>
				<Button
					aria-expanded={open}
					className=""
					disabled={disabled}
					role="combobox"
					size={"sm"}
					variant="ghost"
				>
					{selectedModel ? (
						<div className="flex items-center space-x-1.5">
							{selectedModel.icon &&
								(() => {
									const Icon = Icons[selectedModel.icon];
									return <Icon className="size-3" />;
								})()}
							<p>{selectedModel.name}</p>
						</div>
					) : (
						"Select Model..."
					)}

					<ChevronDown className="opacity-50" />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-sm p-0">
				<Command className="mb-0">
					<CommandInput className="h-9" placeholder="Search model..." />
					<CommandList className="max-h-full pb-0">
						<CommandEmpty>No model found.</CommandEmpty>
						<ScrollArea className="max-h-96">
							<CommandGroup>
								{models.map((model) => {
									const Icon = model.icon ? Icons[model.icon] : Icons.logo;

									return (
										<CommandItem
											className="group flex px-2 py-2 transition-colors hover:bg-none hover:bg-transparent data-[selected=true]:bg-transparent"
											key={model.id}
											onSelect={() => handleSelect(model.id)}
											value={model.id}
										>
											{/* <div className="flex h-full w-16 items-center justify-center rounded-md bg-accent"> */}
											<div className="flex w-16 items-center justify-center self-stretch rounded-md bg-accent group-hover:bg-muted-foreground/20">
												<Icon className="size-5" />
											</div>
											<div className="flex w-full flex-col items-start rounded-md px-2 py-2 group-hover:bg-muted-foreground/20">
												<div className="flex w-full items-start justify-between">
													<h2 className="font-semibold text-sm">
														{model.name}
													</h2>
												</div>
												<p className="text-xs text-zinc-400 leading-relaxed">
													{model.description}
												</p>
											</div>
										</CommandItem>
									);
								})}
							</CommandGroup>
						</ScrollArea>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}

// export function ModelSelect() {
//     const [isOpen, setIsOpen] = useState(false);
//     const [selectedModel, setSelectedModel] = useState<Model>(models[0]);

//     const handleSelect = (model: Model) => {
//         setSelectedModel(model);
//         setIsOpen(false);
//     };

//     return (
//         <div className="mx-auto w-full max-w-4xl">
//             <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
//                 {/* Header */}
//                 <div className="border-zinc-800 border-b px-6 py-5">
//                     <h1 className="font-semibold text-2xl">Select Model</h1>
//                 </div>

//                 {/* Select Trigger */}
//                 <button
//                     className="w-full px-6 py-6 text-left transition-colors hover:bg-zinc-900/50"
//                     onClick={() => setIsOpen(!isOpen)}
//                 >
//                     <div className="mb-3 flex items-start justify-between">
//                         <h2 className="font-semibold text-xl">{selectedModel.name}</h2>
//                         <div className="flex items-center gap-3">
//                             {selectedModel.isNew && (
//                                 <span className="rounded-md border border-green-800 bg-green-950/50 px-2.5 py-1 font-semibold text-green-500 text-xs">
//                                     NEW
//                                 </span>
//                             )}
//                             <ChevronDown
//                                 className={`h-5 w-5 text-zinc-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
//                             />
//                         </div>
//                     </div>
//                     <p className="mb-4 text-zinc-400 leading-relaxed">
//                         {selectedModel.description}
//                     </p>
//                     <div className="mb-3 flex items-center gap-2">
//                         {selectedModel.metadata && (
//                             <>
//                                 <span className="text-sm text-zinc-500">
//                                     {selectedModel.metadata}
//                                 </span>
//                                 <span className="text-zinc-600">·</span>
//                             </>
//                         )}
//                         <span className="text-sm text-zinc-500">{selectedModel.refs}</span>
//                     </div>
//                     <div className="flex items-center gap-1.5">
//                         <Sparkles className="h-5 w-5 text-purple-500" />
//                         <span className="font-semibold text-white">
//                             {selectedModel.credits}
//                         </span>
//                     </div>
//                 </button>

//                 {/* Dropdown Content */}
//                 {isOpen && (
//                     <div className="divide-y divide-zinc-800 border-zinc-800 border-t">
//                         {models
//                             .filter((model) => model.id !== selectedModel.id)
//                             .map((model) => (
//                                 <Button
//                                     className="w-full px-6 py-6 text-left transition-colors hover:bg-zinc-900/50"
//                                     key={model.id}
//                                     onClick={() => handleSelect(model)}
//                                     variant={"ghost"}
//                                 >
//                                     <div className="mb-3 flex items-start justify-between">
//                                         <h2 className="font-semibold text-xl">{model.name}</h2>
//                                         {model.isNew && (
//                                             <span className="rounded-md border border-green-800 bg-green-950/50 px-2.5 py-1 font-semibold text-green-500 text-xs">
//                                                 NEW
//                                             </span>
//                                         )}
//                                     </div>
//                                     <p className="mb-4 text-zinc-400 leading-relaxed">
//                                         {model.description}
//                                     </p>
//                                     <div className="mb-3 flex items-center gap-2">
//                                         {model.metadata && (
//                                             <>
//                                                 <span className="text-sm text-zinc-500">
//                                                     {model.metadata}
//                                                 </span>
//                                                 <span className="text-zinc-600">·</span>
//                                             </>
//                                         )}
//                                         <span className="text-sm text-zinc-500">{model.refs}</span>
//                                     </div>
//                                     <div className="flex items-center gap-1.5">
//                                         <Sparkles className="h-5 w-5 text-purple-500" />
//                                         <span className="font-semibold text-white">
//                                             {model.credits}
//                                         </span>
//                                     </div>
//                                 </Button>
//                             ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

import { ChevronDown } from "lucide-react";
import { useState } from "react";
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
import { models } from "../../models";
import { withForm } from "./context";
import { imageFormOpts } from "./options";
export const ImageModel = withForm({
	...imageFormOpts,
	render: ({ form }) => {
		const [open, setOpen] = useState(false);
		return (
			<form.Field
				children={(field) => {
					const selectedModel = field.state.value;
					const selectedProvider = selectedModel.provider as keyof typeof Icons;
					const CurrentIcon =
						Icons[selectedProvider === "google" ? "gemini" : selectedProvider];

					return (
						<Popover onOpenChange={setOpen} open={open}>
							<PopoverTrigger asChild>
								<Button
									aria-expanded={open}
									className=""
									role="combobox"
									size={"sm"}
									type="button"
									variant="outline"
								>
									<div className="flex items-center space-x-1.5">
										<CurrentIcon className="size-3" />
										<p>{selectedModel.name}</p>
									</div>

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
													const provider = model.provider as keyof typeof Icons;
													const Icon =
														Icons[provider === "google" ? "gemini" : provider];

													return (
														<CommandItem
															className="group flex px-2 py-2 transition-colors hover:bg-none hover:bg-transparent data-[selected=true]:bg-transparent"
															key={model.value}
															// onSelect={() => handleSelect(model.value)}
															onSelect={() => {
																field.handleChange(model);
																setOpen(false);
															}}
															value={model.value}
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
				}}
				name="model"
			/>
		);
	},
});

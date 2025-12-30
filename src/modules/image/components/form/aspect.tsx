import { buttonVariants } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
} from "@/components/ui/select";
import { aspectRatiosOpts } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { withForm } from "./context";
import { imageFormOpts } from "./options";
export const Aspect = withForm({
	...imageFormOpts,
	render: ({ form }) => {
		return (
			<form.AppField
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid;
					return (
						<Select
							name={field.name}
							onValueChange={field.handleChange}
							value={field.state.value}
						>
							<SelectTrigger
								aria-invalid={isInvalid}
								// className="w-[70px] cursor-pointer justify-center border-0 px-2 dark:bg-input/20 hover:dark:dark:bg-input/30"
								// className="min-w-[60px] border-0 dark:bg-transparent"
								className={cn(buttonVariants({ variant: "outline" }), "w-20")}
								size="sm"
								withIcon={false}
							>
								<p>{field.state.value}</p>
							</SelectTrigger>
							<SelectContent position="popper">
								<SelectGroup>
									<SelectLabel>Aspect Ratio</SelectLabel>
									{aspectRatiosOpts.map((ratio) => (
										<SelectItem
											data-slot="select-item-indicator"
											key={ratio.value}
											value={ratio.value}
										>
											<AspectRatioShape ratio={ratio.ratio} />

											<span className="">{ratio.label}</span>
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					);
				}}
				name="ratio"
			/>
		);
	},
});

function AspectRatioShape({ ratio }: { ratio: number }) {
	// Calculate dimensions for a fixed container
	const containerSize = 24; // Base size in pixels
	let width = containerSize;
	let height = containerSize;

	if (ratio > 1) {
		// Landscape (wider than tall)
		height = containerSize / ratio;
	} else if (ratio < 1) {
		// Portrait (taller than wide)
		width = containerSize * ratio;
	}

	return (
		<div className="flex h-6 w-6 items-center justify-center">
			<div
				className="rounded-xs border border-gray-500 transition-colors"
				style={{
					width: `${width}px`,
					height: `${height}px`,
				}}
			/>
		</div>
	);
}

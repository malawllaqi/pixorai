import { buttonVariants } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { withForm } from "./context";
import { imageFormOpts } from "./options";

export const Count = withForm({
	...imageFormOpts,
	render: ({ form }) => (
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
							className={cn(buttonVariants({ variant: "outline" }))}
							size="sm"
						>
							<SelectValue placeholder="Select" />
						</SelectTrigger>
						<SelectContent position="popper">
							<SelectGroup>
								<SelectLabel>Number of images</SelectLabel>
								{Array.from({ length: 4 }, (_, index) => {
									const v = (index + 1).toString();
									return (
										<SelectItem key={v} value={v}>
											{v}
										</SelectItem>
									);
								})}
							</SelectGroup>
						</SelectContent>
					</Select>
				);
			}}
			name="n"
		/>
	),
});

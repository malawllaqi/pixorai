import { useMutation } from "@tanstack/react-query";
import { CornerDownLeftIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Image } from "@/components/ai-elements/image";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupTextarea,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { orpc } from "@/lib/client";
import { Aspect } from "./aspect";
import { Attachment } from "./attachment";
import { useAppForm } from "./context";
import { Count } from "./count";
import { ImageModel } from "./image-models";
import { imageFormOpts } from "./options";

export function CreateImage() {
	const { t } = useTranslation();
	const { mutate, isPending, data } = useMutation(
		orpc.image.create.mutationOptions({
			onSuccess: async (data) => {
				console.log(data);
				toast.success("created image");
			},
			onError: (err) => {
				console.log(err);
			},
		})
	);
	const form = useAppForm({
		...imageFormOpts,
		onSubmit: async ({ value }) => {
			mutate({
				model: { provider: value.model.provider, value: value.model.value },
				prompt: value.prompt,
			});
		},
	});

	return (
		<div className="relative size-full h-screen">
			<div className="mx-auto flex h-full max-w-4xl flex-col p-6">
				<div className="grid h-full items-center justify-center">
					{data?.length
						? data.map((res, index) => {
								console.log(res);
								return (
									<div key={index}>
										<Image
											{...res}
											// @ts-expect-error
											base64={res?.base64Data}
											className="aspect-square h-[450px] border"
										/>
									</div>
								);
							})
						: null}
				</div>
				{/* ------ */}
				<div className="flex flex-col">
					<form
						onSubmit={(e) => {
							e.preventDefault();
							form.handleSubmit();
						}}
					>
						<InputGroup className="size-full bg-card dark:bg-card">
							<form.AppField
								children={(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid;

									return (
										<InputGroupTextarea
											aria-invalid={isInvalid}
											className="field-sizing-content max-h-48 min-h-16"
											// disabled={isPending}
											id={field.name}
											name={field.name}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											placeholder={t("chat:input.placeholder")}
											value={field.state.value}
										/>
									);
								}}
								name="prompt"
							/>

							<InputGroupAddon align="block-end">
								<Attachment form={form} />
								<ImageModel form={form} />
								<Aspect form={form} />
								<Count form={form} />
								<InputGroupButton
									className="ml-auto"
									disabled={isPending}
									size="sm"
									type="submit"
									variant="default"
								>
									{isPending ? <Spinner /> : <CornerDownLeftIcon />}
								</InputGroupButton>
							</InputGroupAddon>
						</InputGroup>
					</form>
				</div>
			</div>
		</div>
	);
}

import { ImageIcon, PlusIcon, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	FileUpload,
	FileUploadItem,
	FileUploadItemDelete,
	FileUploadItemMetadata,
	FileUploadItemPreview,
	FileUploadList,
	FileUploadTrigger,
} from "@/components/ui/file-upload";
import { InputGroupButton } from "@/components/ui/input-group";
import { withForm } from "./context";
import { imageFormOpts } from "./options";

export const Attachment = withForm({
	...imageFormOpts,
	render: ({ form }) => (
		<form.AppField
			children={(field) => (
				<FileUpload
					accept="image/*"
					className="relative"
					maxFiles={2}
					maxSize={5 * 1024 * 1024}
					multiple
					onFileReject={(_, message) => {
						toast.error(message);
					}}
					onValueChange={field.handleChange}
					value={field.state.value}
				>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<InputGroupButton
								className=""
								size="icon-sm"
								type="button"
								variant="ghost"
							>
								<PlusIcon />
							</InputGroupButton>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="start">
							<DropdownMenuItem asChild>
								<FileUploadTrigger asChild>
									<Button
										className="size-7 w-full rounded-sm"
										size="icon"
										type="button"
										variant="ghost"
									>
										<ImageIcon className="mr-2 size-4" />
										Add photos
									</Button>
								</FileUploadTrigger>
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
					<FileUploadList className="flex flex-row items-center">
						{field.state.value?.length
							? field.state.value.map((file, index) => (
									<FileUploadItem
										className="max-w-36 p-1.5"
										key={index}
										value={file}
									>
										<FileUploadItemPreview className="size-8 [&>svg]:size-5" />
										<FileUploadItemMetadata size="sm" />
										<FileUploadItemDelete asChild>
											<Button className="size-7" size="icon" variant="ghost">
												<X />
												<span className="sr-only">Delete</span>
											</Button>
										</FileUploadItemDelete>
									</FileUploadItem>
								))
							: null}
					</FileUploadList>
				</FileUpload>
			)}
			name="files"
		/>
	),
});

import { Field, FieldError, FieldLabel } from "../ui/field";
import {
	FileUpload,
	FileUploadDropzone,
	FileUploadItem,
	FileUploadItemDelete,
	FileUploadItemMetadata,
	FileUploadItemPreview,
	FileUploadList,
	FileUploadTrigger,
	type FileUploadProps,
} from "../ui/file-upload";
import { Button } from "../ui/button";
import { IconUpload, IconX } from "@tabler/icons-react";

interface TfFileInputProps<TForm extends { Field: any; state: { values: Record<string, any> } }>
	extends Omit<FileUploadProps, "value" | "defaultValue" | "onValueChange" | "name"> {
	form: TForm;
	name: keyof TForm["state"]["values"];
	label?: string;
	className?: string;
}

export function TfFileInput<TForm extends { Field: any; state: { values: Record<string, any> } }>({
	form,
	name,
	label,
	className,
	multiple,
	maxFiles,
	required,
	...uploadProps
}: TfFileInputProps<TForm>) {
	return (
		<form.Field name={name as string}>
			{(field: any) => {
				const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
				const currentValue = field.state.value;
				const files: File[] = Array.isArray(currentValue)
					? currentValue
					: currentValue
						? [currentValue]
						: [];

				return (
					<Field data-invalid={isInvalid} className={className}>
						{label && (
							<FieldLabel>
								{label} {required && <span className="text-destructive">*</span>}
							</FieldLabel>
						)}

						<FileUpload
							name={field.name}
							className="w-full"
							value={files}
							onValueChange={(nextFiles) => {
								if (Array.isArray(field.state.value) || multiple) {
									field.handleChange(nextFiles);
								} else {
									field.handleChange(nextFiles[0] ?? null);
								}
							}}
							multiple={multiple}
							maxFiles={multiple ? maxFiles : 1}
							required={required}
							invalid={isInvalid}
							{...uploadProps}
						>
							<FileUploadDropzone>
								<div className="flex flex-col items-center gap-2 text-center">
									<div className="flex items-center justify-center rounded-full border p-2.5">
										<IconUpload className="size-6 text-muted-foreground" />
									</div>
									<p className="font-medium text-sm">Drag & drop files here</p>
									<p className="text-muted-foreground text-xs">
										{multiple
											? "Or click to browse"
											: "Or click to browse (single file)"}
									</p>
								</div>
								<FileUploadTrigger asChild>
									<Button variant="outline" size="sm" className="mt-2 w-fit">
										Browse files
									</Button>
								</FileUploadTrigger>
							</FileUploadDropzone>
							<FileUploadList>
								{files.map((file, index) => (
									<FileUploadItem key={index} value={file}>
										<FileUploadItemPreview />
										<FileUploadItemMetadata />
										<FileUploadItemDelete asChild>
											<Button variant="ghost" size="icon" className="size-7">
												<IconX />
											</Button>
										</FileUploadItemDelete>
									</FileUploadItem>
								))}
							</FileUploadList>
						</FileUpload>

						{isInvalid && <FieldError errors={field.state.meta.errors} />}
					</Field>
				);
			}}
		</form.Field>
	);
}

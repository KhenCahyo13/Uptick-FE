import { Field, FieldError, FieldLabel } from "../ui/field";
import {
	FileUpload,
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

interface TfButtonFileInputProps<TForm extends { Field: any; state: { values: Record<string, any> } }>
	extends Omit<FileUploadProps, "value" | "defaultValue" | "onValueChange" | "name"> {
	form: TForm;
	name: keyof TForm["state"]["values"];
	label?: string;
	className?: string;
	buttonLabel?: string;
}

export function TfButtonFileInput<TForm extends { Field: any; state: { values: Record<string, any> } }>({
	form,
	name,
	label,
	className,
	multiple,
	maxFiles,
	required,
	buttonLabel = "Upload files",
	...uploadProps
}: TfButtonFileInputProps<TForm>) {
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
							<FileUploadTrigger asChild>
								<Button variant="outline" size="sm" type="button">
									<IconUpload className="size-4" />
									{buttonLabel}
								</Button>
							</FileUploadTrigger>
							
							<FileUploadList>
								{files.map((file, index) => (
									<FileUploadItem key={index} value={file}>
										<FileUploadItemPreview />
										<FileUploadItemMetadata />
										<FileUploadItemDelete asChild>
											<Button variant="ghost" size="icon" className="size-7">
												<IconX className="size-4" />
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

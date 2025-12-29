import type { EditorState, SerializedEditorState } from "lexical";

import { Field, FieldError, FieldLabel } from "../ui/field";
import { Editor } from "../blocks/editor-00/editor";
import { cn } from "@/lib/utils";

interface TfEditorInputProps<TForm extends { Field: any; state: { values: Record<string, any> } }> {
    form: TForm;
    name: keyof TForm["state"]["values"];
    label?: string;
    required?: boolean;
    className?: string;
    onSerializedChange?: (serializedState: SerializedEditorState) => void;
}

export function TfEditorInput<TForm extends { Field: any; state: { values: Record<string, any> } }>({
    form,
    name,
    label,
    required,
    className,
    onSerializedChange,
}: TfEditorInputProps<TForm>) {
    return (
        <form.Field name={name as string}>
            {(field: any) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                    <Field data-invalid={isInvalid} className={cn(
                        'w-88 md:w-120 lg:w-136',
                        className
                    )}>
                        {label && (
                            <FieldLabel>
                                {label} {required && <span className="text-destructive">*</span>}
                            </FieldLabel>
                        )}
                        <Editor
                            onHtmlChange={(html) => {
                                field.handleChange(html);
                            }}
                            onSerializedChange={(serializedState: SerializedEditorState) => {
                                onSerializedChange?.(serializedState);
                            }}
                        />
                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                );
            }}
        </form.Field>
    );
}

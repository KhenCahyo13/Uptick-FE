import type { TextareaHTMLAttributes } from "react";

import { Field, FieldError, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";

interface TfTextareaInputProps<TForm extends { Field: any; state: { values: Record<string, any> } }> extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "form" | "name"> {
    form: TForm;
    name: keyof TForm["state"]["values"];
    label?: string;
}

export function TfTextareaInput<TForm extends { Field: any; state: { values: Record<string, any> } }>({
    form,
    name,
    label,
    ...props
}: TfTextareaInputProps<TForm>) {
    return (
        <form.Field name={name as string}>
            {(field: any) => {
                const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                    <Field data-invalid={isInvalid}>
                        {label && (
                            <FieldLabel htmlFor={field.name}>
                                {label} {props.required && <span className="text-destructive">*</span>}
                            </FieldLabel>
                        )}
                        <Textarea
                            className="h-32"
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            aria-invalid={isInvalid}
                            placeholder={props.placeholder}
                            {...props}
                        />

                        {isInvalid && (
                            <FieldError errors={field.state.meta.errors} />
                        )}
                    </Field>
                );
            }}
        </form.Field>
    );
}

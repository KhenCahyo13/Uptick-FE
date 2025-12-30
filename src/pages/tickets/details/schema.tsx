import z from "zod";

import type { CreateTicketCommentFormValues } from "./types";

export const createTicketCommentFormSchema = z.object({
    comment: z.string().min(5, "Comment must be at least 5 characters long"),
    attachments: z.array(z.instanceof(File)
        .refine(
            (file) => ["image/jpeg", "image/png", "image/jpg", "application/pdf"].includes(file.type),
            "File must be jpg, png, jpeg, or pdf"
        )
        .refine(
            (file) => file.size <= 2 * 1024 * 1024,
            "File size must not exceed 2MB"
        )
    ).nullable(),
});

export const createTicketCommentFormDefaultValues: CreateTicketCommentFormValues = {
    comment: "",
    attachments: null,
};
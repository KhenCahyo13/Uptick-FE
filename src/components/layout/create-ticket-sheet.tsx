import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import z from "zod";

import { createTicket } from "@/api/tickets";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { priorityOptions } from "@/pages/tickets/data";
import { useComponentsStore } from "@/stores/components";

import { TfEditorInput } from "../tanstack-form/editor-input";
import { TfFileInput } from "../tanstack-form/file-input";
import { TfSelectInput } from "../tanstack-form/select-input";
import { TfTextInput } from "../tanstack-form/text-input";
import { Button } from "../ui/button";
import { FieldGroup } from "../ui/field";

export type CreateTicketFormValues = z.infer<typeof createTicketFormSchema>;

const createTicketFormSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters long"),
    description: z.string().min(10, "Description must be at least 10 characters long"),
    priority: z.enum(["1", "2", "3", "4"] as const, {
        error: "Priority must be one of: low, medium, high, or urgent",
    }),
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

const createTicketFormDefaultValues: CreateTicketFormValues = {
    title: "",
    description: "",
    priority: "1",
    attachments: null,
};

export const CreateTicketSheet = () => {
    const queryClient = useQueryClient();
    const { openCreateTicketSheet, setOpenCreateTicketSheet } = useComponentsStore();

    const mutation = useMutation({
        mutationFn: (payload: CreateTicketFormValues) => createTicket(payload),
    });

    const form = useForm({
        defaultValues: createTicketFormDefaultValues,
        validators: {
            onChange: createTicketFormSchema,
            onSubmit: createTicketFormSchema
        },
        onSubmit: async ({ value }) => {
            mutation.mutate(value, {
                onSuccess: (data) => {
                    if (data.success) {
                        queryClient.invalidateQueries({ queryKey: ['tickets'] });
                        toast.success(data.message);
                        setOpenCreateTicketSheet(false);
                        form.reset();
                    } else {
                        toast.error(data.message);
                    }
                },
                onError: () => {
                    toast.error("Failed to create ticket. Please try again.");
                }
            })
        }
    })

    return (
        <Sheet open={openCreateTicketSheet} onOpenChange={setOpenCreateTicketSheet}>
            <SheetContent className="w-full md:w-lg lg:w-xl">
                <form
                    className="h-full flex flex-col"
                    id="create-ticket-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                >
                    <SheetHeader>
                        <SheetTitle>Create Ticket</SheetTitle>
                        <SheetDescription>
                            Fill out the form below to create a new ticket.
                        </SheetDescription>
                    </SheetHeader>
                    <FieldGroup className="grid flex-1 auto-rows-min gap-4 px-4 overflow-y-scroll">
                        <TfTextInput
                            required
                            form={form}
                            name="title"
                            label="Title"
                            placeholder="Enter the ticket title"
                        />
                        <TfSelectInput
                            required
                            form={form}
                            name="priority"
                            label="Priority"
                            options={priorityOptions}
                        />
                        <TfEditorInput
                            required
                            form={form}
                            name="description"
                            label="Description"
                        />
                        <TfFileInput
                            multiple
                            form={form}
                            name="attachments"
                            label="Attachments"
                            accept="image/jpeg,image/png,image/jpg,application/pdf"
                        />
                    </FieldGroup>
                    <SheetFooter>
                        <Button type="submit" disabled={mutation.isPending}>Save</Button>
                        <Button type="button" variant='outline' disabled={mutation.isPending} onClick={() => form.reset()}>Reset</Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
}
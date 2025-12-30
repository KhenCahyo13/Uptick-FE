import { IconSend2 } from "@tabler/icons-react";
import { type FC,memo } from "react";

import { TfButtonFileInput } from "@/components/tanstack-form/button-file-input";
import { TfTextareaInput } from "@/components/tanstack-form/textarea-input";
import { Button } from "@/components/ui/button";

import type { CreateTicketCommentFormProps } from "../types";

const CreateTicketCommentForm: FC<CreateTicketCommentFormProps> = ({
    form,
    isCreateCommentLoading
}) => (
    <form
        id="create-ticket-comment-form"
        className="sticky bottom-0 flex flex-col gap-y-2 bg-background"
        onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
        }}
    >
        <TfTextareaInput
            form={form}
            name="comment"
            placeholder="Enter your comment..."
            required
        />
        <TfButtonFileInput
            form={form}
            name="attachments"
            buttonLabel="Attach files"
            multiple
            accept="image/jpeg,image/png,image/jpg,application/pdf"
        />
        <div className="flex justify-end">
            <Button size='sm' disabled={isCreateCommentLoading} type="submit">
                <IconSend2 />
                Submit
            </Button>
        </div>
    </form>
);

export default memo(CreateTicketCommentForm);
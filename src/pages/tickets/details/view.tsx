import { memo, type FC } from "react";
import type { TicketDetailsViewProps } from "./types";
import TicketDetailsInformation from "./components/information";
import TicketComments from "./components/comments";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { IconSend2 } from "@tabler/icons-react";

const TicketDetailsView: FC<TicketDetailsViewProps> = ({
    ticket,
    comments,
    isTicketLoading,
    isCommentsLoading
}) => (
    <div className="flex flex-col gap-y-6 relative">
        <TicketDetailsInformation
            ticket={ticket}
            isTicketLoading={isTicketLoading}
        />
        <Separator />
        {/* Comments */}
        <TicketComments
            comments={comments}
            isCommentsLoading={isCommentsLoading}
        />
        {/* Comment Form */}
        <div className="sticky bottom-0">
            <div className="flex flex-col gap-y-2">
                <Textarea placeholder="Enter your comments" />
                <div className="flex justify-end">
                    <Button size='sm'>
                        <IconSend2 />
                        Submit
                    </Button>
                </div>
            </div>
        </div>
    </div>
);

export default memo(TicketDetailsView);
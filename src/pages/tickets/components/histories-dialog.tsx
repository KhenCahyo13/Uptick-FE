import { IconArrowRight, IconHistory } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { memo, type FC } from "react";

import { getTicketHistories } from "@/api/tickets";
import { FallbackAction } from "@/components/fallback/action";
import { FallbackImage } from "@/components/fallback/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatToLocalDateTime } from "@/lib/datetime";
import { getPriorityBadgeClass, getStatusBadgeClass } from "@/lib/ticket";
import type { TicketHistoriesDialogProps } from "../types";
import type { TicketHistory } from "@/types/ticket";
import { TicketHistoriesSkeleton } from "./skeleton";

const TicketHistoriesDialog: FC<TicketHistoriesDialogProps> = ({
	open,
	onOpenChange,
	selectedTicketId,
}) => {
	const { data: histories, isLoading, isError, refetch } = useQuery({
		queryKey: ['ticket-histories', selectedTicketId],
		queryFn: () => getTicketHistories(selectedTicketId!),
		enabled: !!selectedTicketId && open,
	});

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-2xl">
				<DialogHeader>
					<div className="flex items-center gap-4">
						<IconHistory className="size-5 text-primary" />
						<div className="flex flex-col gap-0.5">
							<DialogTitle>Ticket Histories</DialogTitle>
							<DialogDescription>Review all changes made to this ticket.</DialogDescription>
						</div>
					</div>
				</DialogHeader>
				<Separator />
				{isLoading ? (
					<TicketHistoriesSkeleton />
				) : isError ? (
					<FallbackAction onAction={refetch} />
				) : histories?.data && histories.data.length > 0 ? (
					<div className="flex max-h-104 flex-col gap-3 overflow-y-auto pr-1">
						{histories.data.map((history) => (
							<TicketHistoryItem key={history.id} history={history} />
						))}
					</div>
				) : (
					<FallbackImage imagePath="/assets/fallback/empty.svg" label="No histories found for this ticket." />
				)}
			</DialogContent>
		</Dialog>
	);
};

const TicketHistoryItem: FC<{ history: TicketHistory }> = ({ history }) => {
	const causerName = history.causer?.name || 'System';
	const causerInitials = history.causer?.name ? history.causer.name.slice(0, 2).toUpperCase() : 'SY';
	const oldStatus = history.properties.old?.status_label;
	const newStatus = history.properties.attributes?.status_label;
	const oldPriority = history.properties.old?.priority_label;
	const newPriority = history.properties.attributes?.priority_label;

	const hasStatusChange = !!oldStatus || !!newStatus;
	const hasPriorityChange = !!oldPriority || !!newPriority;

	return (
		<div className="flex gap-3 rounded-md border p-3">
			<Avatar className="h-10 w-10">
				<AvatarFallback className="bg-primary text-white font-medium">{causerInitials}</AvatarFallback>
			</Avatar>
			<div className="flex flex-1 flex-col gap-2">
				<div className="flex items-start justify-between gap-2">
					<div className="flex flex-col gap-0.5">
						<p className="text-sm font-medium">{causerName}</p>
						<p className="text-xs text-muted-foreground">{formatToLocalDateTime(history.created_at)}</p>
					</div>
                    {history.event && (
                        <Badge variant="secondary" className="capitalize">
                            {history.event}
                        </Badge>
                    )}
				</div>
				<p className="text-sm text-muted-foreground">{history.description}</p>
				{(hasStatusChange || hasPriorityChange) && (
					<div className="flex flex-wrap items-center gap-3">
						{hasStatusChange && (
							<HistoryChange
								label="Status"
								oldValue={oldStatus}
								newValue={newStatus}
								getBadgeClass={(value) => getStatusBadgeClass(value as string)}
							/>
						)}
						{hasPriorityChange && (
							<HistoryChange
								label="Priority"
								oldValue={oldPriority}
								newValue={newPriority}
								getBadgeClass={(value) => getPriorityBadgeClass(value as number)}
							/>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

const HistoryChange: FC<{ label: string; oldValue?: string | number; newValue?: string | number; getBadgeClass: (value: string | number) => string; }> = ({
	label,
	oldValue,
	newValue,
	getBadgeClass,
}) => (
	<div className="flex items-center gap-2 text-xs">
		<span className="font-medium text-muted-foreground">{label}</span>
		{oldValue && (
			<Badge className={getBadgeClass(oldValue)}>
				{oldValue}
			</Badge>
		)}
		{oldValue && newValue && <IconArrowRight className="size-4 text-muted-foreground" />}
		{newValue && (
			<Badge className={getBadgeClass(newValue)}>
				{newValue}
			</Badge>
		)}
	</div>
);

export default memo(TicketHistoriesDialog);

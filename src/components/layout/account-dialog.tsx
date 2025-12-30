import { IconMail, IconShield, IconUserCircle } from "@tabler/icons-react";
import { memo, type FC, useCallback } from "react";

import { FallbackImage } from "@/components/fallback/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";
import { useComponentsStore } from "@/stores/components";

const AccountDialog: FC = () => {
    const { user } = useAuthStore();
    const { openAccountDialog, setOpenAccountDialog, setOpenUpdateAccountDialog } = useComponentsStore();

    const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : "--";

    const handleUpdateClick = useCallback(() => {
        setOpenAccountDialog(false);
        setOpenUpdateAccountDialog(true);
    }, [setOpenAccountDialog, setOpenUpdateAccountDialog]);

    return (
        <Dialog open={openAccountDialog} onOpenChange={setOpenAccountDialog}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <IconUserCircle className="size-5 text-primary" />
                        <div className="flex flex-col gap-0.5">
                            <DialogTitle>Account</DialogTitle>
                            <DialogDescription>Review your account information.</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <Separator />
                {user ? (
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 rounded-md">
                                <AvatarFallback className="rounded-md bg-primary text-white font-semibold">
                                    {initials}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <p className="text-sm font-semibold">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                        </div>
                        <Badge variant='secondary'>{user.role}</Badge>
                    </div>
                ) : (
                    <FallbackImage imagePath="/assets/fallback/empty.svg" label="No account data available." />
                )}
                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setOpenAccountDialog(false)}
                    >
                        Close
                    </Button>
                    <Button type="button" onClick={handleUpdateClick} disabled={!user}>
                        Update Account
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default memo(AccountDialog);

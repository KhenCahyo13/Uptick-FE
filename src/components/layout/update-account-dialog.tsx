import { IconLock, IconMail, IconSettings, IconUser } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { memo, type FC, useCallback, useEffect } from "react";
import { toast } from "sonner";

import { updateUser } from "@/api/users";
import { TfTextInput } from "@/components/tanstack-form/text-input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";
import { useComponentsStore } from "@/stores/components";
import { updateUserFormDefaultValues, updateUserFormSchema } from "@/pages/users/schema";
import type { UpdateUserFormValues } from "@/pages/users/types";

const UpdateAccountDialog: FC = () => {
    const { user, setUser } = useAuthStore();
    const { openUpdateAccountDialog, setOpenUpdateAccountDialog } = useComponentsStore();

    const updateMutation = useMutation({
        mutationFn: (payload: UpdateUserFormValues) => updateUser(user!.id, payload),
    });

    const form = useForm({
        defaultValues: updateUserFormDefaultValues,
        validators: {
            onChange: updateUserFormSchema,
            onSubmit: updateUserFormSchema,
        },
        onSubmit: async ({ value }) => {
            if (!user?.id) {
                toast.error("Account not found.");
                return;
            }

            const cleanedPayload: UpdateUserFormValues = {};
            if (value.name) cleanedPayload.name = value.name;
            if (value.email) cleanedPayload.email = value.email;
            if (value.password) cleanedPayload.password = value.password;

            updateMutation.mutate(cleanedPayload, {
                onSuccess: (data) => {
                    if (data.success) {
                        if (data.data) {
                            setUser(data.data);
                        }
                        toast.success(data.message);
                        setOpenUpdateAccountDialog(false);
                        form.reset();
                    } else {
                        toast.error(data.message);
                    }
                },
                onError: () => {
                    toast.error("Failed to update account. Please try again.");
                },
            });
        },
    });

    useEffect(() => {
        if (openUpdateAccountDialog && user) {
            form.setFieldValue("name", user.name ?? "");
            form.setFieldValue("email", user.email ?? "");
            form.setFieldValue("password", "");
        }
    }, [form, openUpdateAccountDialog, user]);

    useEffect(() => {
        if (!openUpdateAccountDialog) {
            form.reset();
        }
    }, [form, openUpdateAccountDialog]);

    const handleDialogChange = useCallback((value: boolean) => {
        setOpenUpdateAccountDialog(value);
        if (!value) {
            form.reset();
        }
    }, [form, setOpenUpdateAccountDialog]);

    return (
        <Dialog open={openUpdateAccountDialog} onOpenChange={handleDialogChange}>
            <DialogContent className="sm:max-w-lg">
                <form
                    id="update-account-form"
                    className="flex flex-col gap-6"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                >
                    <DialogHeader>
                        <div className="flex items-center gap-4">
                            <IconSettings className="size-5 text-primary" />
                            <div className="flex flex-col gap-1">
                                <DialogTitle>Update Account</DialogTitle>
                                <DialogDescription>Modify your account information below.</DialogDescription>
                            </div>
                        </div>
                    </DialogHeader>

                    <FieldGroup className="grid auto-rows-min gap-4">
                        <TfTextInput
                            form={form}
                            name="name"
                            label="Name"
                            placeholder="Enter your name"
                        />
                        <TfTextInput
                            form={form}
                            name="email"
                            label="Email"
                            type="email"
                            placeholder="Enter your email"
                        />
                        <TfTextInput
                            form={form}
                            name="password"
                            label="Password"
                            type="password"
                            placeholder="Leave blank to keep current password"
                        />
                    </FieldGroup>

                    <DialogFooter>
                        <Button type="submit" disabled={updateMutation.isPending || !user?.id}>
                            Save Changes
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={updateMutation.isPending}
                            onClick={() => {
                                form.reset();
                                setOpenUpdateAccountDialog(false);
                            }}
                        >
                            Cancel
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default memo(UpdateAccountDialog);

import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FC, memo, useEffect } from "react";
import { toast } from "sonner";

import { getRoles } from "@/api/roles";
import { createUser, getUserDetails, updateUser } from "@/api/users";
import { FallbackAction } from "@/components/fallback/action";
import { TfSelectInput } from "@/components/tanstack-form/select-input";
import { TfTextInput } from "@/components/tanstack-form/text-input";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { createUserFormDefaultValues, createUserFormSchema, updateUserFormDefaultValues, updateUserFormSchema } from "../schema";
import type { UserCreateUpdateSheetProps } from "../types";
import type { CreateUserFormValues, UpdateUserFormValues } from "../types";
import { UserDetailsSkeleton } from "./skeleton";

const UserCreateUpdateSheet: FC<UserCreateUpdateSheetProps> = ({
    open,
    onOpenChange,
    selectedUserUuid,
    mode,
}) => {
    const queryClient = useQueryClient();
    const isUpdateMode = mode === 'update' && !!selectedUserUuid;

    const { data: details, isLoading: isDetailsLoading, isError: isDetailsError, refetch: refetchDetails } = useQuery({
        queryKey: ['user-details', selectedUserUuid],
        queryFn: () => getUserDetails(selectedUserUuid!),
        enabled: isUpdateMode,
    });

    const { data: roles, isLoading: isRolesLoading, isError: isRolesError, refetch: refetchRoles } = useQuery({
        queryKey: ['roles'],
        queryFn: () => getRoles(undefined, 50),
    });

    const createMutation = useMutation({
        mutationFn: (payload: CreateUserFormValues) => createUser(payload),
    });

    const updateMutation = useMutation({
        mutationFn: (payload: UpdateUserFormValues) => updateUser(selectedUserUuid!, payload),
    });

    const form = useForm({
        defaultValues: mode === 'create' ? createUserFormDefaultValues : updateUserFormDefaultValues,
        validators: {
            onChange: mode === 'create' ? createUserFormSchema : updateUserFormSchema,
            onSubmit: mode === 'create' ? createUserFormSchema : updateUserFormSchema
        },
        onSubmit: async ({ value }) => {
            if (mode === 'create') {
                createMutation.mutate(value as CreateUserFormValues, {
                    onSuccess: (data) => {
                        if (data.success) {
                            queryClient.invalidateQueries({ queryKey: ['users'] });
                            queryClient.invalidateQueries({ queryKey: ['users-overview'] });
                            toast.success(data.message);
                            onOpenChange(false);
                            form.reset();
                        } else {
                            toast.error(data.message);
                        }
                    },
                    onError: () => {
                        toast.error("Failed to create user. Please try again.");
                    }
                });
            } else {
                const cleanedPayload: UpdateUserFormValues = {};
                if (value.name) cleanedPayload.name = value.name;
                if (value.email) cleanedPayload.email = value.email;
                if (value.password) cleanedPayload.password = value.password;
                if (value.role) cleanedPayload.role = value.role;

                updateMutation.mutate(cleanedPayload, {
                    onSuccess: (data) => {
                        if (data.success) {
                            queryClient.invalidateQueries({ queryKey: ['user-details', selectedUserUuid] });
                            queryClient.invalidateQueries({ queryKey: ['users'] });
                            queryClient.invalidateQueries({ queryKey: ['users-overview'] });
                            toast.success(data.message);
                            onOpenChange(false);
                            form.reset();
                        } else {
                            toast.error(data.message);
                        }
                    },
                    onError: () => {
                        toast.error("Failed to update user. Please try again.");
                    }
                });
            }
        }
    });

    // Pre-fill form for update mode
    useEffect(() => {
        if (isUpdateMode && details?.data && open) {
            form.setFieldValue('name', details.data.name);
            form.setFieldValue('email', details.data.email);
            form.setFieldValue('role', details.data.role);
            form.setFieldValue('password', '');
        }
    }, [details?.data, isUpdateMode, open, form]);

    // Reset form when switching modes or closing
    useEffect(() => {
        if (!open) {
            form.reset();
        }
    }, [open, mode, form]);

    const roleOptions = (roles?.data || []).map((role) => ({
        label: role.name,
        value: role.name,
    }));

    const isLoading = (isUpdateMode && isDetailsLoading) || isRolesLoading;
    const isError = (isUpdateMode && isDetailsError) || isRolesError;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full md:w-lg">
                <form
                    className="h-full flex flex-col"
                    id="user-create-update-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                >
                    <SheetHeader>
                        <SheetTitle>{mode === 'create' ? 'Create User' : 'Update User'}</SheetTitle>
                        <SheetDescription>
                            {mode === 'create' 
                                ? 'Fill in the details to create a new user.' 
                                : 'Update the user information below.'}
                        </SheetDescription>
                    </SheetHeader>

                    <FieldGroup className="flex-1 px-4 py-4 overflow-y-scroll">
                        {isLoading ? (
                            <UserDetailsSkeleton />
                        ) : isError ? (
                            <FallbackAction
                                imagePath="/assets/fallback/error.svg"
                                onAction={() => {
                                    if (isUpdateMode) refetchDetails();
                                    refetchRoles();
                                }}
                            />
                        ) : (
                            <div className="flex flex-col gap-4">
                                <TfTextInput
                                    form={form}
                                    name="name"
                                    label="Name"
                                    placeholder="Enter user name"
                                    required={mode === 'create'}
                                />

                                <TfTextInput
                                    form={form}
                                    name="email"
                                    label="Email"
                                    type="email"
                                    placeholder="Enter user email"
                                    required={mode === 'create'}
                                />

                                <TfTextInput
                                    form={form}
                                    name="password"
                                    label="Password"
                                    type="password"
                                    placeholder={mode === 'update' ? 'Leave blank to keep current password' : 'Enter password'}
                                    required={mode === 'create'}
                                />

                                <TfSelectInput
                                    form={form}
                                    name="role"
                                    label="Role"
                                    placeholder="Select a role"
                                    options={roleOptions}
                                    required={mode === 'create'}
                                />
                            </div>
                        )}
                    </FieldGroup>

                    <SheetFooter>
                        <Button
                            type="submit"
                            disabled={createMutation.isPending || updateMutation.isPending || isLoading}
                        >
                            {mode === 'create' ? 'Create' : 'Update'}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={createMutation.isPending || updateMutation.isPending}
                            onClick={() => {
                                form.reset();
                                onOpenChange(false);
                            }}
                        >
                            Cancel
                        </Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
};

export default memo(UserCreateUpdateSheet);

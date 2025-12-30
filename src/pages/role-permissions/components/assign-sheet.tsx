import { IconShield } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FC, memo, useEffect } from "react";
import { toast } from "sonner";

import { getMe } from "@/api/me";
import { getPermissions } from "@/api/permissions";
import { assignPermissions, getRoleDetails } from "@/api/roles";
import { FallbackAction } from "@/components/fallback/action";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAuthStore } from "@/stores/auth-store";
import type { Permission } from "@/types/role-permissions";

import { assignPermissionsFormDefaultValues, assignPermissionsFormSchema } from "../schema";
import type { RoleAssignPermissionsSheetProps } from "../types";
import type { AssignPermissionsFormValues } from "../types";
import { AssignPermissionsSkeleton } from "./skeleton";

const RoleAssignPermissionsSheet: FC<RoleAssignPermissionsSheetProps> = ({
    open,
    onOpenChange,
    selectedRoleUuid,
}) => {
    const queryClient = useQueryClient();
    const { setUser } = useAuthStore();

    const { data: details, isLoading: isDetailsLoading, isError: isDetailsError } = useQuery({
        queryKey: ['role-details', selectedRoleUuid],
        queryFn: () => getRoleDetails(selectedRoleUuid!),
        enabled: !!selectedRoleUuid,
    });

    const { data: permissions, isLoading: isPermissionsLoading, isError: isPermissionsError, refetch: refetchPermissions } = useQuery({
        queryKey: ['permissions'],
        queryFn: () => getPermissions(undefined, 50),
    });

    const assignMutation = useMutation({
        mutationFn: (payload: AssignPermissionsFormValues) => assignPermissions(selectedRoleUuid!, payload),
    });

    const form = useForm({
        defaultValues: assignPermissionsFormDefaultValues,
        validators: {
            onChange: assignPermissionsFormSchema,
            onSubmit: assignPermissionsFormSchema
        },
        onSubmit: async ({ value }) => {
            assignMutation.mutate(value, {
                onSuccess: async (data) => {
                    if (data.success) {
                        queryClient.invalidateQueries({ queryKey: ['role-details', selectedRoleUuid] });
                        queryClient.invalidateQueries({ queryKey: ['roles'] });
                        
                        const meResponse = await getMe();
                        if (meResponse.success) {
                            setUser(meResponse.data);
                        }
                        
                        toast.success(data.message);
                        onOpenChange(false);
                        form.reset();
                    } else {
                        toast.error(data.message);
                    }
                },
                onError: () => {
                    toast.error("Failed to assign permissions. Please try again.");
                }
            })
        }
    });

    // Pre-select existing permissions when role details are loaded
    useEffect(() => {
        if (details?.data?.permissions && open) {
            const existingPermissionUuids = details.data.permissions.map((p: Permission) => p.uuid);
            form.setFieldValue('permissions', existingPermissionUuids);
        }
    }, [details?.data?.permissions, open, form]);

    const permissionOptions = (permissions?.data || []).map((permission) => ({
        label: permission.name,
        value: permission.uuid,
    }));

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full md:w-lg">
                <form
                    className="h-full flex flex-col"
                    id="assign-permissions-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                >
                    <SheetHeader>
                        <SheetTitle>Assign Permissions</SheetTitle>
                        <SheetDescription>
                            {details?.data?.name && `Assign permissions to ${details.data.name}`}
                        </SheetDescription>
                    </SheetHeader>

                    <FieldGroup className="flex-1 px-4 py-4 overflow-y-scroll">
                        {isDetailsLoading || isPermissionsLoading ? (
                            <AssignPermissionsSkeleton />
                        ) : isDetailsError || isPermissionsError ? (
                            <FallbackAction
                                imagePath="/assets/fallback/error.svg"
                                onAction={() => refetchPermissions()}
                            />
                        ) : (
                            <form.Field name="permissions">
                                {(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                                    const selectedPermissions: string[] = field.state.value || [];

                                    const togglePermission = (uuid: string) => {
                                        const current = selectedPermissions || [];
                                        if (current.includes(uuid)) {
                                            field.handleChange(current.filter((id) => id !== uuid));
                                        } else {
                                            field.handleChange([...current, uuid]);
                                        }
                                    };

                                    return (
                                        <Field data-invalid={isInvalid}>
                                            <FieldLabel>
                                                Select Permissions <span className="text-destructive">*</span>
                                            </FieldLabel>
                                            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 max-h-124 overflow-y-auto">
                                                {permissionOptions.map((option) => (
                                                    <label
                                                        key={option.value}
                                                        className="flex items-center gap-3 px-3 py-2 border rounded-md cursor-pointer hover:bg-accent transition-colors"
                                                    >
                                                        <Checkbox
                                                            checked={selectedPermissions.includes(option.value)}
                                                            onCheckedChange={() => togglePermission(option.value)}
                                                        />
                                                        <IconShield className="size-4 text-primary" />
                                                        <span className="text-sm flex-1">{option.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                        </Field>
                                    );
                                }}
                            </form.Field>
                        )}
                    </FieldGroup>

                    <SheetFooter>
                        <Button
                            type="submit"
                            disabled={assignMutation.isPending || isDetailsLoading || isPermissionsLoading}
                        >
                            Assign
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={assignMutation.isPending}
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

export default memo(RoleAssignPermissionsSheet);
import z from "zod";

import type { AssignPermissionsFormValues } from "./types";

export const assignPermissionsFormSchema = z.object({
    permissions: z.array(z.string()).min(1, "At least one permission must be selected"),
});

export const assignPermissionsFormDefaultValues: AssignPermissionsFormValues = {
    permissions: [],
}
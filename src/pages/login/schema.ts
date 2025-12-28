import { z } from "zod";

import type { LoginFormValues } from "./types";

export const loginFormSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const loginFormDefaultValues: LoginFormValues = {
    email: "john.doe@example.com",
    password: "password123",
};
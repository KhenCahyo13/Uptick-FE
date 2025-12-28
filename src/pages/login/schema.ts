import { z } from "zod";
import type { LoginFormValue } from "./types";

export const loginFormSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const loginFormDefaultValues: LoginFormValue = {
    email: "",
    password: "",
};
import { z } from "zod";
import type { loginFormSchema } from "./schema";

export type LoginFormValue = z.infer<typeof loginFormSchema>;

export interface LoginViewProps {
    form : ReturnType<typeof import("@tanstack/react-form").useForm<LoginFormValue>>;
}
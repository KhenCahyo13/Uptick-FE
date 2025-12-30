import z from "zod";

import type { CreateUserFormValues, UpdateUserFormValues } from "./types";

export const createUserFormSchema = z.object({
    name: z.string().min(1, "Name is required").max(255, "Name must not exceed 255 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    role: z.string().min(1, "Role is required"),
});

export const updateUserFormSchema = z.object({
    name: z.string().min(1, "Name is required").max(255, "Name must not exceed 255 characters").optional(),
    email: z.string().email("Invalid email address").optional().or(z.literal('')),
    password: z.string().min(8, "Password must be at least 8 characters").optional().or(z.literal('')),
    role: z.string().optional(),
});

export const createUserFormDefaultValues: CreateUserFormValues = {
    name: '',
    email: '',
    password: '',
    role: '',
};

export const updateUserFormDefaultValues: UpdateUserFormValues = {
    name: '',
    email: '',
    password: '',
    role: '',
};

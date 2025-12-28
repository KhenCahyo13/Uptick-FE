import { toast } from "sonner";
import { loginFormDefaultValues, loginFormSchema } from "./schema";
import LoginView from "./view"
import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query";
import { login } from "@/api/auth";
import type { LoginFormValues } from "./types";
import { useAuthStore } from "@/stores/auth-store";
import { useNavigate } from "@tanstack/react-router";

const Login = () => {
    const navigate = useNavigate();
    const { setUser, setTokens } = useAuthStore();

    const mutation = useMutation({
        mutationFn: (payload: LoginFormValues) => login(payload),
    });

    const form = useForm({
        defaultValues: loginFormDefaultValues,
        validators: {
            onSubmit: loginFormSchema
        },
        onSubmit: async ({ value }) => {
            mutation.mutate(value, {
                onSuccess: (data) => {
                    if (data.success) {
                        setUser(data.data);
                        setTokens(data.meta ?? null);
                        navigate({ to: '/' });
                    } else {
                        toast.error(data.message || "Login failed. Please check your credentials and try again.");
                    }
                },
                onError: () => {
                    toast.error("Login failed. Please check your credentials and try again.");
                }
            })
        }
    });

    return <LoginView
        form={form}
    />;
};

export default Login;
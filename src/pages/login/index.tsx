import { toast } from "sonner";
import { loginFormDefaultValues, loginFormSchema } from "./schema";
import LoginView from "./view"
import { useForm } from "@tanstack/react-form"

const Login = () => {
    const form = useForm({
        defaultValues: loginFormDefaultValues,
        validators: {
            onSubmit: loginFormSchema
        },
        onSubmit: async ({ value }) => {
            toast.success("Login successful!");
            console.log("Login form submitted with value:", value);
        }
    });

    return <LoginView
        form={form}
    />;
};

export default Login;
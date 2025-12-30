import { type FC,memo } from "react"

import { TfTextInput } from "@/components/tanstack-form/text-input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    FieldDescription,
    FieldGroup,
    FieldSeparator,
} from "@/components/ui/field"

import type { LoginViewProps } from "./types"

const LoginView: FC<LoginViewProps> = ({
    form,
    isLoginLoading
}) => {
    return (
        <div className="bg-primary flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm md:max-w-4xl">
                <div className='flex flex-col gap-6'>
                    <Card className="overflow-hidden p-0">
                        <CardContent className="grid p-0 md:grid-cols-2">
                            <form
                                id="login-form"
                                className="p-6 md:p-8"
                                onSubmit={(e) => {
                                    e.preventDefault()
                                    form.handleSubmit()
                                }}
                            >
                                <FieldGroup>
                                    <div className="flex flex-col items-center gap-4 text-center">
                                        <img src="/assets/logos/logo-light.png" alt="Uptick Logo" className="w-32" />
                                        <p className="text-muted-foreground text-balance">
                                            Login to your <span className="text-primary font-medium">Uptick</span> account to continue.
                                        </p>
                                    </div>
                                    <TfTextInput
                                        required
                                        form={form}
                                        name="email"
                                        label="Email"
                                        placeholder="Enter your email"
                                    />
                                    <TfTextInput
                                        required
                                        form={form}
                                        type="password"
                                        name="password"
                                        label="Password"
                                        placeholder="Enter your password"
                                    />
                                    <Button type="submit" disabled={isLoginLoading}>Login</Button>
                                    <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">Or continue with</FieldSeparator>
                                    <Button variant="outline" type="button">
                                        <img src="/assets/logos/google.png" alt="Google Logo" className="w-6" />
                                        Login with Google
                                    </Button>
                                    <FieldDescription className="text-center">
                                        Don&apos;t have an account? <a href="#">Sign up</a>
                                    </FieldDescription>
                                </FieldGroup>
                            </form>
                            <div className="bg-muted relative hidden md:block">
                                <img
                                    src="/assets/banners/login-banner.png"
                                    alt="Image"
                                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                                />
                            </div>
                        </CardContent>
                    </Card>
                    <FieldDescription className="px-6 text-center text-background">
                        By clicking continue, you agree to our <span className="underline">Terms of Service</span>{" "}
                        and <span className="underline">Privacy Policy</span>.
                    </FieldDescription>
                </div>
            </div>
        </div>
    )
}

export default memo(LoginView);
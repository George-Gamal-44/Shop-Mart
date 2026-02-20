"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import * as z from "zod"


import { Eye, EyeOff } from "lucide-react"
// import { useState } from "react"


import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"



const formSchema = z.object({
    name: z.string().min(2, "name is required"),
    email: z.string().email("invalid email"),
    phone: z.string().min(11, "phone required"),
    password: z.string().min(6, "min 6 chars"),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
})

type FormData = z.infer<typeof formSchema>



export default function RegisterForm() {

    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
        },
    })



    async function onSubmit(data: FormData) {

        setIsLoading(true)

        try {

            const res = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    password: data.password,
                    rePassword: data.confirmPassword,
                    phone: data.phone,
                }),
            })

            const result = await res.json()

            if (!res.ok) {
                toast.error(result.message || "Register failed")
                setIsLoading(false)
                return
            }

            toast.success("Account created 🎉")

            router.push("/login")

        } catch (error) {
            toast.error("Server error")
        }

        setIsLoading(false)
    }



    return (
        <div className="flex items-center justify-center min-h-screen">

            <Card className="w-full max-w-md md:max-w-lg lg:max-w-xl shadow-lg">

                <CardHeader>
                    <CardTitle className="text-3xl text-center">Register now and Join US</CardTitle>
                    <CardDescription>
                        Create your account to continue
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>

                            {/* Name */}
                            <Controller name="name" control={form.control} render={({ field, fieldState }) => (<Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Name</FieldLabel>
                                <Input {...field} value={field.value ?? ""} /> {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}</Field>)} />

                            {/* Email */}
                            <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input {...field} value={field.value ?? ""} type="email" />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                            />

                            {/* Phone */}
                            <Controller
                                name="phone"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel>Phone</FieldLabel>
                                        <Input {...field} value={field.value ?? ""} />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />

                            {/* Password */}
                            <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Password</FieldLabel>
                                    <div className="relative">
                                        <Input  {...field} value={field.value ?? ""} type={showPassword ? "text" : "password"} className="pr-10" />
                                        <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                                            onClick={() => setShowPassword((prev) => !prev)}>
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                            />

                            {/* Confirm Password */}
                            <Controller name="confirmPassword" control={form.control} render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Confirm Password</FieldLabel>
                                    <div className="relative">
                                        <Input {...field} value={field.value ?? ""} type={showConfirm ? "text" : "password"} className="pr-10" />
                                        <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                                            onClick={() => setShowConfirm((prev) => !prev)}>
                                            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => form.reset()}
                        >
                            Reset
                        </Button>

                        <Button
                            disabled={isLoading}
                            type="submit"
                            form="register-form"
                        >
                            {isLoading && (
                                <Loader2 className="animate-spin mr-2" />
                            )}
                            Register
                        </Button>

                    </Field>
                </CardFooter>

            </Card>

        </div >
    )
}
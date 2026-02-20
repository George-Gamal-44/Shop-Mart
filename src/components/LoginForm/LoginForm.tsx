"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import * as z from "zod"
import { signIn } from "next-auth/react"
import Link from "next/link"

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
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Loader, Loader2 } from "lucide-react"


const formSchema = z.object({
    email: z
        .email('invalid email').nonempty('email is required'),

    password: z
        .string().nonempty("password is required"),

})

type FormData = z.infer<typeof formSchema>

export default function LoginForm() {

    const [isloading, setIsloading] = useState(false);

    const searchParams = useSearchParams();
    const redirectURL = searchParams.get('url')
    // console.log(searchParams);
    console.log(redirectURL);







    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })
    const router = useRouter()




    async function onSubmit(data: FormData) {

        setIsloading(true)

        const response = await signIn('credentials', {
            email: data.email,
            password: data.password,
            redirect: false,   // مهم جدًا
        })

        if (response?.ok) {
            toast.success("success login")

            // يروح profile بعد login
            router.push('/products')
        } else {
            toast.error(response?.error || "Invalid credentials")
        }

        setIsloading(false)



    }

    return (
        <div className="flex items-center justify-center py-6 mt-10">

            <Card className="w-full max-w-md md:max-w-lg lg:max-w-xl shadow-lg">

                <CardContent>
                    <CardTitle className="text-3xl py-2 text-center">Welcome Back !</CardTitle>
                    <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <Controller
                                name="email"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-rhf-demo-email">
                                            Email
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            type="email"
                                            id="form-rhf-demo-email"
                                            aria-invalid={fieldState.invalid}

                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="password"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-rhf-demo-password">
                                            Password
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            type="password"
                                            id="form-rhf-demo-password"
                                            aria-invalid={fieldState.invalid}

                                        />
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
                        <Button type="button" variant="outline" onClick={() => form.reset()}>
                            Reset
                        </Button>
                        <Button disabled={isloading} type="submit" form="form-rhf-demo">
                            {isloading && <Loader2 className="animate-spin" />}
                            Submit
                        </Button>
                    </Field>
                </CardFooter>
            <p className="text-sm text-center mt-4">
                If you don’t have an account,{" "}
                <Link
                    href="/register"
                    className="text-blue-600 font-medium hover:underline">
                    SignIn 
                </Link>
                <span> now</span>
            </p>
            </Card>
        </div>
    )
}

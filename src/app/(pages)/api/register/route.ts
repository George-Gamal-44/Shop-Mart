import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {

        const body = await req.json()

        const response = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signup",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                cache: "no-store",  
                body: JSON.stringify({
                    name: body.name,
                    email: body.email,
                    password: body.password,
                    rePassword: body.rePassword,
                    phone: body.phone,
                }),
            }
        )

        const data = await response.json()

        return NextResponse.json(data, {
            status: response.status,
        })

    } catch (error) {

        console.error("REGISTER ERROR:", error)

        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )
    }
}
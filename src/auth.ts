import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions : AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Route",
            credentials: {
                email: { placeholder: 'ahmed@gmail.com' },
                password: { label: "Enter Your Password", type: "password" },
            },
            async authorize(data) {
                const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin', {

                    method: 'POST',
                    body: JSON.stringify({ email: data?.email, password: data?.password }),
                    headers: { "Content-Type": 'application/json' }

                });
                const payLoad = await response.json();
                if (response.ok) {
                    return {
                        id: payLoad.user.email,
                        usreRes: payLoad.usre,
                        tokenRes: payLoad.token,

                    }
                } else {
                    throw new Error(payLoad.message);
                }

            }

        })
    ],
    pages: {
        signIn: '/login',
        error: '/login'

    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        // بتشفر
        async jwt({ token, user }) {
            if (user) {
                token.usreRes = user.usreRes;
                token.tokenRes = user.tokenRes;
                

            }
            return token;
        },
        // بتفك التشفير
        async session({ session, token }) {
            session.user = token.usreRes;
            session.token = token.tokenRes;
            return session;
        },
    }
}












// import { AuthOptions, User } from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";

// export const authOptions: AuthOptions = {
//     providers: [
//         CredentialsProvider({
//             name: "Route",
//             credentials: {
//                 email: { label: "Email", type: "email" },
//                 password: { label: "Password", type: "password" },
//             },

//             async authorize(credentials) {
//                 const response = await fetch(
//                     "https://ecommerce.routemisr.com/api/v1/auth/signin",
//                     {
//                         method: "POST",
//                         headers: { "Content-Type": "application/json" },
//                         body: JSON.stringify({
//                             email: credentials?.email,
//                             password: credentials?.password,
//                         }),
//                     }
//                 );

//                 const data = await response.json();

//                 if (!response.ok) {
//                     throw new Error(data.message || "Login failed");
//                 }

//                 const user: User = {
//                     id: data.user._id,
//                     name: data.user.name,
//                     email: data.user.email,
//                 };

//                 // نضيف بيانات إضافية
//                 (user as any).role = data.user.role;
//                 (user as any).accessToken = data.token;

//                 return user;
//             },
//         }),
//     ],

//     pages: {
//         signIn: "/login",
//         error: "/login",
//     },

//     secret: process.env.NEXTAUTH_SECRET,

//     callbacks: {
//         async jwt({ token, user }) {
//             if (user) {
//                 token.name = user.name;
//                 token.email = user.email;
//                 token.role = (user as any).role;
//                 token.accessToken = (user as any).accessToken;
//             }

//             return token;
//         },

//         async session({ session, token }) {
//             session.user = {
//                 name: token.name as string,
//                 email: token.email as string,
//                 role: token.role as string,
//             };

//             (session as any).accessToken = token.accessToken;

//             return session;
//         },
//     },
// };
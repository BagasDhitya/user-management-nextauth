import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import Discord from "next-auth/providers/discord";

export const authOptions: NextAuthOptions = {
    providers: [

        // login via email + password
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: {
                    label: 'Email',
                    type: 'text',
                    placeholder: 'your@email.com'
                },
                password: {
                    label: 'Password',
                    type: 'password'
                },
            },
            async authorize(credentials) {
                // contoh validasi (yang asli harus dicek dari DB)
                if (credentials?.email === "test@mail.com" && credentials.password === "123456") {
                    return {
                        id: "1",
                        name: "Test User",
                        email: "test@mail.com"
                    }
                }

                //jika gagal login
                return null
            }
        }),

        // login via google
        Google({
            clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET!
        }),

        // login via Discord
        Discord({
            clientId: process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_DISCORD_CLIENT_SECRET!
        })
    ],
    secret: process.env.NEXT_PUBLIC_AUTH_SECRET,
    session: {
        strategy: 'jwt'
    },
    pages: {
        signIn: 'auth/signin'
    }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
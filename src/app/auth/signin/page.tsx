'use client'
import { signIn } from "next-auth/react"
import { useState } from "react"

export default function SignIn() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    async function handleCredentialsLogin(e: React.FormEvent) {
        e.preventDefault()
        await signIn('credentials', {
            email: email,
            password: password,
            callbackUrl: '/dashboard' // redirect setelah login
        })

    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Login</h1>

            {/* Login with credentials */}
            <form
                onSubmit={handleCredentialsLogin}
                className="flex flex-col gap-2 w-64"
            >
                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded"
                >
                    Login
                </button>
            </form>
            <div className="my-4">OR</div>

            {/* Login with google */}
            <button
                onClick={() => signIn('google', {
                    callbackUrl: '/dashboard'
                })}
                className="bg-red-500 text-white p-2 rounded"
            >Login with Google
            </button>

            <div className="my-4">OR</div>
            {/* Login with Discord */}
            <button
                onClick={() => signIn('discord', {
                    callbackUrl: '/dashboard'
                })}
                className="bg-indigo-600 text-white p-2 rounded w-64"
            >
                Login with Discord
            </button>
        </div>
    )
}
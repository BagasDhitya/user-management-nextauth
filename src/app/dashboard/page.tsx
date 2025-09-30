import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"

export default async function Dashboard() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/auth/signin")
    }

    return (
        <div className="p-10">
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <p>Welcome, {session?.user?.name}</p>
            <p>Email : {session?.user?.email}</p>
        </div>
    )
}

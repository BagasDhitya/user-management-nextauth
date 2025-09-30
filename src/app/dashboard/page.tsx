import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getUsers, createUser, updateUser, deleteUser } from "./action";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/auth/signin");
    }

    const users = await getUsers();

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-6">User Management</h1>

            {/* Add User Form */}
            <form
                action={async (formData) => {
                    "use server";
                    await createUser({
                        email: formData.get("email") as string,
                        password: formData.get("password") as string,
                    });
                }}
                className="flex gap-2 mb-6"
            >
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="border p-2 rounded"
                    required
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    className="border p-2 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Add
                </button>
            </form>

            {/* User List */}
            <table className="w-full border-collapse border">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Password</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users?.map((user: any) => (
                        <tr key={user.id}>
                            <td className="border p-2">{user.id}</td>
                            <td className="border p-2">{user.email}</td>
                            <td className="border p-2">{user.password}</td>
                            <td className="border p-2 flex gap-2">
                                {/* Update Password */}
                                <form
                                    action={async (formData) => {
                                        "use server";
                                        await updateUser(user.id, {
                                            password: formData.get("password") as string,
                                        });
                                    }}
                                    className="flex gap-2"
                                >
                                    <input
                                        name="password"
                                        type="password"
                                        placeholder="New password"
                                        className="border p-1"
                                    />
                                    <button
                                        type="submit"
                                        className="bg-yellow-500 text-white px-2 rounded"
                                    >
                                        Update
                                    </button>
                                </form>

                                {/* Delete User */}
                                <form
                                    action={async () => {
                                        "use server";
                                        await deleteUser(user.id);
                                    }}
                                >
                                    <button
                                        type="submit"
                                        className="bg-red-500 text-white px-2 rounded"
                                    >
                                        Delete
                                    </button>
                                </form>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

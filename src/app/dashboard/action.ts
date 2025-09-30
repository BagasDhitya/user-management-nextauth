"use server";

import { supabase } from "@/lib/supabase";

// Create User
export async function createUser(data: { email: string; password: string }) {
    const { error } = await supabase.from("users").insert([data]);
    if (error) throw new Error(error.message);
}

// Read Users
export async function getUsers() {
    const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data;
}

// Update User
export async function updateUser(id: string, data: { name?: string; role?: string; password?: string }) {
    const { error } = await supabase.from("users").update(data).eq("id", id);
    if (error) throw new Error(error.message);
}

// Delete User
export async function deleteUser(id: string) {
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) throw new Error(error.message);
}

"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createWorkspace(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  if (name.length < 2 || name.length > 60) {
    redirect("/workspace?error=name");
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: existing, error: lookupError } = await supabase
    .from("workspaces")
    .select("id")
    .limit(1)
    .maybeSingle();

  if (lookupError) {
    redirect("/workspace?error=database");
  }

  if (existing) {
    redirect("/");
  }

  const slug = `rafiq-${randomUUID().slice(0, 8)}`;

  const { error } = await supabase.from("workspaces").insert({
    name,
    slug,
    owner_user_id: user.id,
  });

  if (error) {
    redirect("/workspace?error=create");
  }

  revalidatePath("/workspace");
  redirect("/");
}


import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import DashboardClient from "./DashboardClient";

export const instant = false;

export default async function HomePage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: workspace, error } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .eq("owner_user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error("تعذر تحميل مساحة العمل.");
  }

  if (!workspace) {
    redirect("/workspace");
  }

  return (
    <DashboardClient
      email={user.email ?? ""}
      workspaceName={workspace.name}
      workspaceSlug={workspace.slug}
    />
  );
}

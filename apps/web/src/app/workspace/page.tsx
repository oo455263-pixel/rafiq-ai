import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createWorkspace } from "./actions";
import { logout } from "../login/actions";

type WorkspacePageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function WorkspacePage({
  searchParams,
}: WorkspacePageProps) {
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: workspace, error } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#080d18] px-4 py-12 text-white"
    >
      <section className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#101827] p-8 shadow-2xl md:p-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-cyan-300">
              RAFIQ AI
            </p>
            <h1 className="mt-3 text-3xl font-bold">مساحة العمل</h1>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
            >
              تسجيل الخروج
            </button>
          </form>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#080f1d] p-5">
          <p className="text-sm text-slate-400">الحساب الحالي</p>
          <p className="mt-2 break-all font-medium">{user.email}</p>
        </div>

        {error ? (
          <p className="mt-6 rounded-xl bg-red-400/10 p-4 text-sm text-red-200">
            تعذر تحميل مساحة العمل. تحقق من سياسات قاعدة البيانات.
          </p>
        ) : workspace ? (
          <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-6">
            <p className="text-sm text-emerald-300">مساحة العمل جاهزة</p>
            <h2 className="mt-2 text-2xl font-bold">{workspace.name}</h2>
            <p className="mt-2 text-sm text-slate-400">
              المعرّف: {workspace.slug}
            </p>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              تم العثور على مساحة عمل مرتبطة بحسابك. سنربط بها المحادثات
              والذاكرة والمشاريع في المرحلة التالية.
            </p>
          </div>
        ) : (
          <div className="mt-6">
            <h2 className="text-xl font-bold">أنشئ مساحة العمل الأولى</h2>
            <p className="mt-2 leading-7 text-slate-400">
              هذه المساحة ستكون المكان الذي يجمع محادثاتك ومشاريعك وذاكرتك.
            </p>

            {params.error && (
              <p className="mt-4 rounded-xl bg-red-400/10 p-3 text-sm text-red-200">
                {params.error === "name"
                  ? "اسم المساحة يجب أن يكون بين حرفين و60 حرفاً."
                  : "تعذر إنشاء المساحة. تحقق من الاتصال والصلاحيات ثم حاول مجدداً."}
              </p>
            )}

            <form action={createWorkspace} className="mt-6 space-y-4">
              <label className="block text-sm text-slate-300">
                اسم مساحة العمل
                <input
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  defaultValue="مساحة رفيق الرئيسية"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none focus:border-cyan-400"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
              >
                إنشاء مساحة العمل
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}

export const instant = false;

import { login, signup } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  const errorMessages: Record<string, string> = {
    missing: "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
    login: "تعذر تسجيل الدخول. تحقق من بيانات الحساب.",
    signup: "تعذر إنشاء الحساب. تحقق من البريد وكلمة المرور.",
  };

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#080d18] px-4 py-10 text-white"
    >
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#101827] shadow-2xl md:grid-cols-2">
        <section className="flex flex-col justify-center border-b border-white/10 p-8 md:border-b-0 md:border-l md:p-12">
          <div className="mb-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl font-bold text-cyan-300">
              R
            </div>
            <p className="text-sm font-semibold tracking-widest text-cyan-300">
              RAFIQ AI
            </p>
            <h1 className="mt-3 text-3xl font-bold">مرحباً بعودتك</h1>
            <p className="mt-3 leading-8 text-slate-400">
              مساحة عملك الذكية، مشاريعك، محادثاتك وذاكرتك في مكان واحد.
            </p>
          </div>

          {params.error && (
            <p className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">
              {errorMessages[params.error] ?? "حدث خطأ. حاول مرة أخرى."}
            </p>
          )}

          {params.message === "confirm-email" && (
            <p className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm leading-7 text-emerald-200">
              تم إرسال طلب إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد الحساب
              قبل تسجيل الدخول.
            </p>
          )}

          <form action={login} className="space-y-4">
            <h2 className="text-lg font-semibold">تسجيل الدخول</h2>

            <label className="block text-sm text-slate-300">
              البريد الإلكتروني
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none transition focus:border-cyan-400"
                placeholder="name@example.com"
              />
            </label>

            <label className="block text-sm text-slate-300">
              كلمة المرور
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none transition focus:border-cyan-400"
                placeholder="••••••••"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              دخول إلى رفيق
            </button>
          </form>
        </section>

        <section className="p-8 md:p-12">
          <h2 className="text-2xl font-bold">إنشاء حساب جديد</h2>
          <p className="mt-3 leading-7 text-slate-400">
            أنشئ حسابك حتى تبدأ مساحة العمل الخاصة بك.
          </p>

          <form action={signup} className="mt-8 space-y-4">
            <label className="block text-sm text-slate-300">
              الاسم
              <input
                name="display_name"
                type="text"
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none transition focus:border-cyan-400"
                placeholder="اسمك"
              />
            </label>

            <label className="block text-sm text-slate-300">
              البريد الإلكتروني
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none transition focus:border-cyan-400"
                placeholder="name@example.com"
              />
            </label>

            <label className="block text-sm text-slate-300">
              كلمة المرور
              <input
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#080f1d] px-4 py-3 outline-none transition focus:border-cyan-400"
                placeholder="8 أحرف على الأقل"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 font-bold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              إنشاء حساب
            </button>
          </form>

          <p className="mt-6 text-xs leading-6 text-slate-500">
            بإنشاء الحساب، ستتمكن من استخدام مساحة عمل خاصة بك. لا تشارك كلمة
            مرورك مع أي شخص.
          </p>
        </section>
      </div>
    </main>
  );
}

export const instant = false;

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();

    const { error } = await supabase
      .from("workspaces")
      .select("id")
      .limit(1);

    if (error) {
      return Response.json(
        {
          ok: false,
          service: "RAFIQ",
          database: "unavailable",
          code: error.code,
        },
        { status: 503 }
      );
    }

    return Response.json({
      ok: true,
      service: "RAFIQ",
      database: "connected",
      security: "RLS enabled",
    });
  } catch {
    return Response.json(
      {
        ok: false,
        service: "RAFIQ",
        database: "unavailable",
      },
      { status: 503 }
    );
  }
}
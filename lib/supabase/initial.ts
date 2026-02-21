import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export default async function createSupabaseServer() {
  const cookieStore = await cookies();

  return createServerClient(
    "https://hczxryeswjqlhpmrtsdp.supabase.co",
    "sb_publishable_ljTktw7jyt3O09PGHhP7Ng_bpTCODIW",
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, {
              ...options,
              maxAge: 60 * 60 * 24 * 3, 
            });
          });
        },
      },
    },
  );
}

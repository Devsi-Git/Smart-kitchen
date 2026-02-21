"use server";

import { authSchema } from "../schema/authSchema";
import createSupabaseServer from "./initial";

type userData = {
  session: object | null;
  user: object | null;
  error: string | null;
};

export async function auth(data: {
  email: string;
  password: string;
}): Promise<userData> {
  const validated = authSchema.safeParse(data);

  if (!validated.success) {
    return {
      session: null,
      user: null,
      error: "داده‌های ورودی اشتباه است.",
    };
  }

  const supabase = await createSupabaseServer();

  const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (signUpErr) {
    if (signUpErr.code === "user_already_exists") {
      const { data: loginData, error: loginErr } =
        await supabase.auth.signInWithPassword({
          email: validated.data.email,
          password: validated.data.password,
        });
      if (loginErr) {
        console.log(loginErr);
        return {
          session: null,
          user: null,
          error:
            loginErr.code === "invalid_credentials"
              ? "داده‌های ورودی اشتباه است ."
              : "ارتباط خود را چک کنید .",
        };
      }
      return {
        session: loginData.session,
        user: loginData.user,
        error: null,
      };
    }
    console.log(signUpErr);
    return {
      session: null,
      user: null,
      error: "ارتباط خود را چک کنید.",
    };
  }
  return {
    session: signUpData.session,
    user: signUpData.user,
    error: null,
  };
}

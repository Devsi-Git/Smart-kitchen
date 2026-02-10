"use server";
import { authSchema } from "../schema/authSchema";
import supabase from "./initial";

type userData = {
  Session: object | null;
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
      Session: null,
      user: null,
      error: "داده‌های ورودی اشتباه است .",
    };
  }

  const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (signUpErr) {
    if (signUpErr?.code === "user_already_exists") {
      const { data: loginData, error: loginErr } =
        await supabase.auth.signInWithPassword({
          email: validated.data.email,
          password: validated.data.password,
        });
      if (loginErr) {
        if (loginErr?.code === "invalid_credentials") {
          return {
            Session: null,
            user: null,
            error: "داده‌های ورودی اشتباه است .",
          };
        } else {
          return {
            Session: null,
            user: null,
            error: "ارتباط خود را چک کنید .",
          };
        }
      }
      return {
        Session: loginData.session,
        user: loginData.user,
        error: null,
      };
    } else {
      return {
        Session: null,
        user: null,
        error: "ارتباط خود را چک کنید .",
      };
    }
  }

  return {
    Session: signUpData.session,
    user: signUpData.user,
    error: null,
  };
}

import z from "zod";

export const authSchema = z.object({
  email: z.string().email("لطفا یک ایمیل وارد کنید ."),
  password: z
    .string()
    .min(8, "حداقل ۸ کاراکتر .")
    .regex(/^(?=.*[A-Za-z])(?=.*\d).+$/, "رمز عبور باید شامل حرف و عدد باشد ."),
});

export type AuthForm = z.infer<typeof authSchema>;

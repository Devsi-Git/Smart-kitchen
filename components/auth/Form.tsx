"use client";

import { LuLockKeyhole } from "react-icons/lu";
import { FaRegEye } from "react-icons/fa";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";
import { useForm } from "react-hook-form";
import { auth } from "@/lib/supabase/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthForm, authSchema } from "@/lib/schema/authSchema";
import { useState } from "react";

import Btn from "../general/Btn";
import Input from "./Input";

export default function Form() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AuthForm>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthForm) => {
    const result = await auth(data);

    console.log(errors);
    console.log(result);
    if (result?.error) {
      setError("password", {
        message: result.error,
      });
    }
    console.log(errors);
  };

  return (
    <form
      className="flex items-center -top-2 relative flex-col gap-9"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex items-center flex-col gap-7">
        <Input
          placeholder="ایمیل"
          type="email"
          name="email"
          register={register}
          icon1={null}
          icon2={<MdAlternateEmail />}
        />
        <span className="absolute top-11 right-6 text-sm font-semibold text-red-700">
          {errors.email && errors.email.message}
        </span>
        <Input
          placeholder="گذرواژه"
          name="password"
          register={register}
          type={showPassword ? "text" : "password"}
          icon1={
            <div className="text-lg hover:scale-110 cursor-pointer">
              {
                <div
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-lg hover:scale-110 cursor-pointer select-none"
                >
                  {showPassword ? <IoEyeOffOutline /> : <FaRegEye />}
                </div>
              }
            </div>
          }
          icon2={<LuLockKeyhole />}
        />
        <span className="absolute top-29 right-6 text-sm font-semibold text-red-700">
          {errors.password && errors.password.message}
        </span>
      </div>
      <Btn type="submit" disabled={isSubmitting}>
        {isSubmitting ? "در حال ارسال..." : "ارسـال"}
      </Btn>
    </form>
  );
}

import { AuthForm } from "@/lib/schema/authSchema";
import { UseFormRegister } from "react-hook-form";

type InputProps = {
  name: "email" | "password";
  type: string;
  placeholder: string;
  register: UseFormRegister<AuthForm>;
  icon1?: React.ReactNode;
  icon2?: React.ReactNode;
};

export default function Input({
  type,
  placeholder,
  icon1,
  icon2,
  name,
  register,
}: InputProps) {
  return (
    <div className="bg-backgroundLight py-2 px-3 border-textLight rounded-full w-85 h-11 flex gap-2 border items-center ">
      {icon2}
      <input
        {...register(name)}
        className=" w-full text-lg placeholder:text-base placeholder:font-semibold focus:outline-0  text-textDark placeholder:text-[#bdbdbd]"
        type={type}
        placeholder={placeholder}
        name={type}
      />
      {icon1}
    </div>
  );
}

import { LuEye, LuEyeClosed, LuLockKeyhole } from "react-icons/lu";
import { FaRegEye, FaRegEyeSlash, FaRegUser } from "react-icons/fa";
import Input from "./Input";
import Btn from "../general/Btn";
import { CiUser } from "react-icons/ci";
import { FiUser } from "react-icons/fi";
import { TbEyeClosed } from "react-icons/tb";
import { IoEyeOffOutline } from "react-icons/io5";

export default function Form() {
  return (
    <>
      <div className="flex items-center flex-col mb-6 gap-4">
        <Input
          name="userName"
          placeholder=" نام کاربری"
          type="text"
          icon1={null}
          icon2={<FiUser />}
        />

        <Input
          name="password"
          placeholder="گذرواژه"
          type="password"
          icon1={
            <div className="text-lg hover:scale-110 cursor-pointer">
              {1 ? <FaRegEye /> : <IoEyeOffOutline />}
            </div>
          }
          icon2={<LuLockKeyhole />}
        />
      </div>
      <Btn />
    </>
  );
}

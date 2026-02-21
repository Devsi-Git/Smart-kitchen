import { TiArrowDownThick } from "react-icons/ti";
import { TbToolsKitchen3 } from "react-icons/tb";
import Link from "next/link";
import Logo from "../general/Logo";

export default function HeroSection() {
  return (
    <div className="flex flex-col mt-15 items-center">
      <Logo />
      <p className="mt-23 mb-10 text-3xl flex font-semibold">
        بگو چی داری تا بگم چی بپزی
        <TbToolsKitchen3 className="text-2xl mt-2 mr-0.5" />
      </p>
      <Link
        className="text-xl flex items-center flex-col gap-2 group text-textLight font-semibold"
        href={"/auth"}
      >
        برای شروع ثبت نام کنید
        <TiArrowDownThick className=" group-hover:translate-y-3 relative transition-all text-2xl" />
      </Link>
    </div>
  );
}

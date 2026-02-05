import Image from "next/image";
import Link from "next/link";
import { PiForkKnife } from "react-icons/pi";
import { TiArrowDownThick } from "react-icons/ti";

export default function HeroSection() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-center items-center mt-15 gap-2">
        <div className="relative  w-25 h-45">
          <Image
            className="object-contain"
            src={
              "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/HeroPic2.jpg"
            }
            alt="mood"
            fill
          />
        </div>
        <h1 className="font-extrabold leading-20  pb-7.5 text-8xl">
          فودیـــــــــی <br /> مــــــــــودی
        </h1>
        <div className="relative w-25 h-45">
          <Image
            className="object-contain"
            src={
              "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/heroPic1.jpg"
            }
            alt="mood"
            fill
          />
        </div>
      </div>
      <p className="mt-23 mb-10 text-3xl flex font-semibold">
        بگو چی داری ؟ تا بگم چی بپزی
        <PiForkKnife className="text-2xl mt-2.5 mr-1" />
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

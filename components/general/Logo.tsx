import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex justify-center items-center gap-2">
      <div className="relative  w-25 h-45">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/HeroPic2.png"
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
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/heroPic1.png"
          }
          alt="mood"
          fill
        />
      </div>
    </div>
  );
}

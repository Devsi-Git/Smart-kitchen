import Image from "next/image";

export default function HomeBg() {
  return (
    <div className="-z-10 relative">
      <div className="fixed left-140 -scale-y-100 -top-25 w-50 h-40">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/bgpic1.png"
          }
          alt="mood"
          fill
        />
      </div>
      <div className="fixed left-0  top-5 w-50 h-40">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/bgpic1.png"
          }
          alt="mood"
          fill
        />
      </div>
      <div className="fixed right-0 -scale-x-100 top-15 w-50 h-40">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/bgpic1.png"
          }
          alt="mood"
          fill
        />
      </div>
      <div className="fixed left-40 top-90 w-50 h-40">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/bgpic1.png"
          }
          alt="mood"
          fill
        />
      </div>
      <div className="fixed left-220 -scale-x-100  top-120 w-50 h-40">
        <Image
          className="object-contain"
          src={
            "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ui/bgpic1.png"
          }
          alt="mood"
          fill
        />
      </div>
    </div>
  );
}

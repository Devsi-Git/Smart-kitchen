import Closer from "@/components/auth/Closer";
import Form from "@/components/auth/Form";
import Logo from "@/components/general/Logo";

export default function page() {
  return (
    <main className="fixed inset-0 flex items-center z-20 justify-center">
      <Closer />
      <div className="bg-backgroundLight z-30 flex flex-col items-center w-150 h-110 rounded-3xl shadow-2xl">
        <div className="scale-35 -top-7 relative">
          <Logo />
        </div>
        <h2 className="text-2xl text-textDark relative -top-12 font-extrabold">
          ثبت نام / ورود کن سرآشپز !
        </h2>
        <Form />
      </div>
    </main>
  );
}

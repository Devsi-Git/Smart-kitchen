import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="my-2.5 flex  ">
      <ul className=" gap-20 jusst flex w-fit mx-auto  font-semibold ">
        <Link href={"/"}>
          <li className=" text-background bg-textLight rounded-lg px-2 hover:scale-90 transition-all">
            صفحه اصلی
          </li>
        </Link>
        <Link href={"/user"}>
          <li className="  text-background bg-textLight rounded-lg px-2 hover:scale-90 transition-all">
            حساب کاربری
          </li>
        </Link>
      </ul>
    </nav>
  );
}

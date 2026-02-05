import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="my-2.5 flex  ">
      <ul className=" gap-20 jusst flex w-fit mx-auto  font-semibold ">
        <li className=" text-background bg-textLight rounded-lg px-2 hover:scale-90 transition-all">
          <Link href={"/"}> صفحه اصلی </Link>
        </li>
        <li className="  text-background bg-textLight rounded-lg px-2 hover:scale-90 transition-all">
          <Link href={"/user"}> حساب کاربری </Link>
        </li>
      </ul>
    </nav>
  );
}

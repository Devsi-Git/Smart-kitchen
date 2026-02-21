import { TbFridge } from "react-icons/tb";
import { Ingredient } from "./ClientBridge";
import { useDroppable } from "@dnd-kit/react";
import IngIcon from "./IngIcon";
import { PiCookingPot } from "react-icons/pi";

export default function IngContainer({
  children,
  id,
}: {
  children: React.ReactNode;
  id: string;
}) {
  const { ref } = useDroppable({
    id,
    type: "column",
    accept: "item",
  });

  return (
    <section className=" w-fit h-fit rounded-3xl flex z-10 shadow-md flex-col gap-4 py-5 pb-7 px-7 bg-backgroundLight">
      {id === "shelf" ? (
        <h3 className="flex gap-1 text-2xl font-bold">
          <span className="mt-1.5">
            <TbFridge />
          </span>
          چی تو یخچال داری ؟
        </h3>
      ) : (
        <h3 className="flex gap-2 text-2xl font-bold">
          <span className="mt-1.25">
            <PiCookingPot />
          </span>
          بریزشون اینجا
        </h3>
      )}

      <div
        ref={ref}
        className="gap-2 w-60 p-1.5 pt-1 max-h-66 min-h-21 scroll-hidden overflow-auto grid grid-cols-3 "
      >
        {children}
      </div>
    </section>
  );
}

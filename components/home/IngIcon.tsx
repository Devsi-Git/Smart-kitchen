"use client";
import Image from "next/image";
import { useSortable } from "@dnd-kit/react/sortable";

export default function IngIcon({
  id,
  index,
  column,
  color,
  url,
}: {
  id: string;
  index: number;
  column: string;
  color: string;
  url: string;
}) {
  const { ref, isDragging } = useSortable({
    id,
    index,
    type: "item",
    accept: "item",
    group: column,
  });
  return (
    <div
      ref={ref}
      data-dragging={isDragging}
      style={{ backgroundColor: color }}
      className={`aspect-square ${isDragging && "scale-107 shadow-[0px_5px_6px_0_rgba(0,0,0,0.25)]"} hover:scale-105 w-18 h-18 border border-textLight flex items-center justify-center rounded-xl`}
    >
      <Image
        className="object-contain w-13 h-13"
        draggable={false}
        src={url}
        alt="ingredient"
        width={100}
        height={100}
      />
    </div>
  );
}

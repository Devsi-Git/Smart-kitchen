"use client";
import { motion } from "motion/react";

import Image from "next/image";

export default function FoodIcon({
  color,
  position,
  pic,
}: {
  color: string;
  position: string;
  pic: string;
}) {
  return (
    <motion.div
      className={`w-27 z-10 h-27 absolute flex items-center justify-center rounded-full ${position}`}
      style={{ backgroundColor: color }}
      initial={{ y: 0 }}
      animate={{ y: 10 }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      <Image
        className="object-contain  w-25 h-25"
        src={pic}
        alt="food"
        width={100}
        height={100}
      />
    </motion.div>
  );
}

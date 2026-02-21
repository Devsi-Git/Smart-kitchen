"use client";

import { useRouter } from "next/navigation";

export default function Closer() {
  const router = useRouter();
  return (
    <div onClick={() => router.back()} className="inset-0  absolute"></div>
  );
}

"use client";

import dynamic from "next/dynamic";

const ScrollOrbit = dynamic(() => import("./ScrollOrbit"), { ssr: false });

export default function ClientScrollOrbit() {
  return <ScrollOrbit />;
}

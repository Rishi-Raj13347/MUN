"use client";

import dynamic from "next/dynamic";

const TacticalGlobe = dynamic(
  () => import("@/components/sections/TacticalGlobe").then((mod) => mod.TacticalGlobe),
  { ssr: false }
);

export function TacticalGlobeWrapper() {
  return <TacticalGlobe />;
}

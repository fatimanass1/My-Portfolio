"use client";

import dynamic from "next/dynamic";
import { useUi } from "@/shared/stores/ui-store";

// The whole easter egg (sky, flight, badge) is downloaded only when someone finds it.
const SecretRoom = dynamic(() => import("./secret-room"), { ssr: false });

export function SecretRoomRoot() {
  const open = useUi((s) => s.secretRoom.open);
  return open ? <SecretRoom /> : null;
}

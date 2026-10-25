"use client";

import dynamic from "next/dynamic";
import { useUi } from "@/shared/stores/ui-store";

// The viewer's code & images load only when someone opens the CV.
const CvViewer = dynamic(() => import("./cv-viewer"), { ssr: false });

export function CvViewerRoot() {
  const open = useUi((s) => s.cvOpen);
  return open ? <CvViewer /> : null;
}

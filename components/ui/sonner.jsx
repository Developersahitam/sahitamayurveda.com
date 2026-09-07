"use client";

import { Toaster as Sonner } from "sonner";

/**
 * App toaster, themed to the Heritage Warm palette — Olive surface with Bone
 * ("Ivory") text and the shared 8px `rounded-brand` corner, matching the
 * Footer's olive/bone pairing. Mounted once in the root layout; fire messages
 * with `toast.success(...)` / `toast(...)` from "sonner".
 */
export function Toaster(props) {
  return (
    <Sonner
      theme="light"
      position="bottom-center"
      duration={4000}
      toastOptions={{
        classNames: {
          toast:
            "group flex items-center gap-3 rounded-brand border border-olive/40 bg-olive text-bone shadow-card px-4 py-3 font-sans text-sm",
          title: "font-sans font-medium text-bone",
          description: "text-bone/80 font-sans",
          actionButton:
            "bg-bone text-olive rounded-[6px] px-2.5 py-1 text-xs font-bold",
          cancelButton: "bg-transparent text-bone/70 text-xs",
          closeButton: "bg-olive text-bone border border-olive/40",
          icon: "text-bone",
        },
      }}
      {...props}
    />
  );
}

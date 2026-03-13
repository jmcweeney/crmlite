"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/**
 * E2 — Auto-assignment notification: non-intrusive, discoverable.
 * In real app: subscribe to push/SSE or poll; here we toast once on first dashboard visit.
 */
export function AutoAssignmentToast() {
  const router = useRouter();

  useEffect(() => {
    const key = "crmlite-auto-assignment-toast-shown";
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    toast.info("New contact assigned", {
      description: "A new contact was assigned to you. Check your queue.",
      action: {
        label: "View dashboard",
        onClick: () => router.push("/dashboard"),
      },
    });
  }, [router]);

  return null;
}

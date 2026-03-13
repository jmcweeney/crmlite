"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";

/** E1 — OAuth handoff UX: loading, then redirect or error with re-auth */
export function AuthHandoff() {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    const t = setTimeout(() => {
      // In real app: validate token from CC Connected; on success setStatus("success") and redirect
      setStatus("success");
      router.replace("/dashboard");
    }, 1500);
    return () => clearTimeout(t);
  }, [router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="size-5 animate-spin" />
              Signing you in
            </CardTitle>
            <CardDescription>
              Connecting to CRMLite. No additional login required.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>E1 — Sign-in issue</CardTitle>
            <CardDescription>
              We couldn’t complete the sign-in from CC Connected.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>Connection failed</AlertTitle>
              <AlertDescription>
                Session may have expired. Return to CC Connected and open CRMLite again, or try again below.
              </AlertDescription>
            </Alert>
            <Button
              onClick={() => {
                setStatus("loading");
                router.refresh();
              }}
            >
              Try again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}

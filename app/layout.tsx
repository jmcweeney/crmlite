import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppShell } from "@/components/app-shell";
import { AutoAssignmentToast } from "@/components/auto-assignment-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRMLite — CC Connected",
  description: "Sales and support CRM module",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased font-sans">
        <TooltipProvider>
          <SidebarProvider>
            <AppShell>{children}</AppShell>
            <AutoAssignmentToast />
            <Toaster richColors position="top-right" />
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}

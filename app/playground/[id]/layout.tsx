import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
// import { Toaster } from "sonner";

const PlaygroundLayout = ({ children }: { children: React.ReactNode }) => {
  return <SidebarProvider>{children}</SidebarProvider>;
};

export default PlaygroundLayout;

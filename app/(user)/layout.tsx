import { ModeToggle } from "@/components/ToggleDarkMode";
import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider>
      <main className="relative">
        <ModeToggle />
        {children}
      </main>
      <SanityLive />
    </ClerkProvider>
  );
};

export default layout;

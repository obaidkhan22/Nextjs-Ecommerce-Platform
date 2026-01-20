import { ModeToggle } from "@/components/ToggleDarkMode";
import { CartStoreProvider } from "@/lib/store/cart-store-provider";
import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider>
      <CartStoreProvider>
        <main className="relative">
          <ModeToggle />
          {children}
        </main>
        <SanityLive />
      </CartStoreProvider>
    </ClerkProvider>
  );
};

export default layout;

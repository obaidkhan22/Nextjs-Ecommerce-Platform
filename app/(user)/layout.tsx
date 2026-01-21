import { CartSheet } from "@/components/CartSheet";
import { Header } from "@/components/layout/Header";
import { CartStoreProvider } from "@/lib/store/cart-store-provider";
import { ChatStoreProvider } from "@/lib/store/chat-store-provider";
import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";
import { ReactNode } from "react";
import { Toaster } from "sonner";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider>
      <CartStoreProvider>
        <ChatStoreProvider>
          <Header />
          <main>{children}</main>
          <CartSheet />
          <Toaster position="bottom-center" />
        </ChatStoreProvider>
        <SanityLive />
      </CartStoreProvider>
    </ClerkProvider>
  );
};

export default layout;

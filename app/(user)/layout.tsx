import { ClerkProvider } from "@clerk/nextjs";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider>
      <main>{children}</main>
    </ClerkProvider>
  );
};

export default layout;

import { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

import { TopHeader } from "./TopHeader";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "../common/WhatsAppButton";
import { ScrollToTop } from "../common/ScrollToTop";

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans overflow-x-hidden w-full max-w-[100vw]">
      <TopHeader />
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}

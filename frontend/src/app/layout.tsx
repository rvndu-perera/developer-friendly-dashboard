import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500", "700"] });

export const metadata = {
  title: "Japolic | Storage Volumes",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} theme-scrollbar`}>
      <body className="bg-surface font-sans text-neutral-900 antialiased">
        <div className="mx-auto flex max-w-[1920px] flex-col gap-3 p-3 sm:p-4 xl:p-6">
          <Header />
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}

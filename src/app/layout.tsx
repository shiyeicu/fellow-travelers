import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "同行者 - 失业人员互助社区",
  description: "为失业者打造的互助社区，在这里学习成长、分享发现、互相支持、重拾信心。",
  keywords: ["失业", "求职", "技能提升", "省钱", "互助", "社区"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[#FAFBFC]" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

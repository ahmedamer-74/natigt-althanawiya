import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "نتائج الطلاب | Student Results",
  description: "ابحث عن نتيجتك باستخدام رقم الجلوس أو الاسم العربي",
  openGraph: {
    title: "نتائج الطلاب | Student Results",
    description: "ابحث عن نتيجتك باستخدام رقم الجلوس أو الاسم العربي",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

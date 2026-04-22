import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "WanderVN — Du lịch theo phong cách của bạn",
  description:
    "Landing du lịch: lịch linh hoạt, hỗ trợ 24/7 và điểm đến được tuyển chọn. Ưu tiên trải nghiệm mobile.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <meta name="agd-partner-manual-verification" />
      </head>
      <body
        className={`${dmSans.className} min-h-full flex flex-col bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}

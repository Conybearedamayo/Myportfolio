import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Conybeare Amores Damayo — Full-Stack Web Developer",
  description:
    "Full-stack developer portfolio of Conybeare Amores Damayo (BSIT, TESDA Certified in Creative Web Design). Built with Next.js App Router, NeonDB, and Tailwind CSS.",
  keywords: [
    "Conybeare Amores Damayo",
    "Full-Stack Web Developer",
    "Next.js",
    "React.js",
    "Vue.js",
    "Quasar",
    "Laravel",
    "Express.js",
    "NeonDB",
    "TESDA Creative Web Design",
  ],
  openGraph: {
    title: "Conybeare Amores Damayo — Full-Stack Web Developer",
    description:
      "Full-stack web developer portfolio built with Next.js, NeonDB, and Tailwind CSS.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FA" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0D11" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('conybeare-portfolio-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#F8F9FA] font-sans text-zinc-900 antialiased overflow-x-hidden dark:bg-[#0B0D11] dark:text-zinc-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

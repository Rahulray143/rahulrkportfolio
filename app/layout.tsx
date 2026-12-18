import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} — ${personal.title}`,
    template: `%s | ${personal.name}`,
  },
  description:
    "Portfolio of Rahul Yadav, a Biomedical Engineer passionate about medical technology, healthcare instrumentation, and engineering solutions that improve patient care.",
  keywords: [
    "Biomedical Engineer",
    "Medical Instrumentation",
    "Clinical Engineering",
    "Healthcare Technology",
    "Medical Equipment",
    "Portfolio",
  ],
  openGraph: {
    title: `${personal.name} — ${personal.title}`,
    description:
      "Biomedical engineering portfolio: medical technology, instrumentation, and healthcare innovation.",
    type: "website",
    siteName: personal.name,
    images: [
      {
        url: personal.heroImage,
        width: 1200,
        height: 800,
        alt: `${personal.name} — ${personal.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.title}`,
    description:
      "Biomedical engineering portfolio: medical technology, instrumentation, and healthcare innovation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink dark:bg-night dark:text-slate-100">
        {/* Prevent theme flash before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`,
          }}
        />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

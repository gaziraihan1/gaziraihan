import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/SessionProvider";
import { AuraBackground } from "@/components/layout/AuraBackground";
import { PageTransitionLoader } from "@/components/layout/PageTransitionLoader";
import { auth } from "@/lib/auth";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gaziraihan.vercel.app"),
  title: {
    default: "Raihan Gazi — Full-Stack Developer",
    template: "%s | Raihan Gazi",
  },
  description: "Full-stack developer in Dhaka, Bangladesh building useful web apps with React and Next.js.",
  keywords: ["Software Engineer", "Web Developer", "Full stack", "React", "Next.js", "UI/UX"],
  authors: [{ name: "Mohammad Raihan Gazi", url: "https://gaziraihan.vercel.app" }],
  creator: "Mohammad Raihan Gazi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gaziraihan.vercel.app",
    siteName: "Raihan Gazi",
    title: "Raihan Gazi — Full-Stack Developer",
    description: siteConfig.description,
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Mohammad Raihan Gazi — Full-Stack Developer",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raihan Gazi — Full-Stack Developer",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${bricolage.variable} font-sans antialiased bg-ink text-paper`}>
        <AuthProvider session={session}>
          <AuraBackground>{children}</AuraBackground>
          <PageTransitionLoader />
        </AuthProvider>
      </body>
    </html>
  );
}

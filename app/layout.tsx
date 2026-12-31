import type { Metadata } from "next";
import {
  Archivo,
  Bricolage_Grotesque,
  Courier_Prime,
  Edu_SA_Beginner,
  Inter,
} from "next/font/google";
import "./globals.css";

// "block" hides text until its font is ready, so a fallback font never flashes first.
const edu = Edu_SA_Beginner({
  variable: "--font-edu",
  subsets: ["latin"],
  display: "block",
});
// Only the handwriting is on every page. The other fonts load when something uses them.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "block",
  preload: false,
});
const courier = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "block",
  preload: false,
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "block",
  preload: false,
});
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "800",
  style: "italic",
  display: "block",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "invusuke", template: "%s | invusuke" },
  description:
    "I design websites, then I have to build them. Projects and UI/UX case studies by invusuke, a computer science student.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${edu.variable} ${bricolage.variable} ${courier.variable} ${inter.variable} ${archivo.variable} antialiased`}
    >
      {/* Browser extensions such as ColorZilla add attributes to body before React starts. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

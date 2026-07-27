import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Museum of Rahul Singh",
  description: "An immersive museum foundation for Rahul Singh's future portfolio.",
  authors: [{ name: "Rahul Singh" }],
  keywords: ["museum", "portfolio", "3d", "three.js", "exhibit"],
  creator: "Rahul Singh",
  publisher: "Rahul Singh",
  category: "Portfolio",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d9d0c1" },
    { media: "(prefers-color-scheme: dark)", color: "#46372a" },
  ],
};

const fontPreloads = [
  {
    family: "Cormorant Garamond",
    weights: [400, 500, 600, 700],
    display: "swap" as const,
    className: "--font-display",
  },
  {
    family: "Inter",
    weights: [400, 500, 600, 700],
    display: "swap" as const,
    className: "--font-sans",
  },
];

function buildGoogleFontsUrl(): string {
  const families = fontPreloads
    .map(
      (f) =>
        `${encodeURIComponent(f.family)}:wght@${f.weights.join(";")}`,
    )
    .join("&family=");
  return `https://fonts.googleapis.com/css2?family=${families}&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={buildGoogleFontsUrl()} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

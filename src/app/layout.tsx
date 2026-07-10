import type { Metadata } from "next";
//@ts-ignore
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Damille Barros Fotografia",
  description:
    "Landing page de fotografia autoral para casamentos, ensaios e retratos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}

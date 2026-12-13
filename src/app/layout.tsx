import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dariia Demko — UI/UX Designer",
  description: "Portfolio of Dariia Demko, UI/UX designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

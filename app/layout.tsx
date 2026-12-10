import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceProvider } from "./components/workspace-state";

export const metadata: Metadata = {
  title: "Research Desk | Sources & Notes",
  description: "A full-stack sources and notes workspace with collections, linked notes, citations, and an AI assistant.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased"><WorkspaceProvider>{children}</WorkspaceProvider></body>
    </html>
  );
}

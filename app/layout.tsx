import WhizzyPreview from "./whizzy-preview";
import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceProvider } from "./components/workspace-state";

export const metadata: Metadata = {
  title: "DevSpace · Workroom · Research Desk · Fieldwork · System Studio",
  description: "Practical coding, document, research, planning and visual design workspaces built by Arthur Best.",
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
      <body className="antialiased"><WorkspaceProvider>{children}</WorkspaceProvider><WhizzyPreview /></body>
    </html>
  );
}

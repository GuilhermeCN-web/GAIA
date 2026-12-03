import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "General Assistant | AI Agent Hub",
  description: "Assistente inteligente para tarefas e dúvidas gerais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#090b12] text-white antialiased">
        <main className="min-h-screen p-4 md:p-5">
          {children}
        </main>
      </body>
    </html>
  );
}
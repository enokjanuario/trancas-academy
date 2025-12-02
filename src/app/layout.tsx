import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trancas Academy - Curso Profissionalizante de Trancas",
  description:
    "Aprenda do zero ao avancado com o metodo exclusivo da especialista Rafaela Santos. Mais de 3.000 alunas ja transformaram suas vidas.",
  keywords:
    "curso de trancas, trancas afro, box braids, curso profissionalizante, beleza, estetica",
  authors: [{ name: "Trancas Academy" }],
  openGraph: {
    title: "Trancas Academy - Curso Profissionalizante",
    description: "Transforme sua paixao por trancas em uma profissao lucrativa",
    type: "website",
  },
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

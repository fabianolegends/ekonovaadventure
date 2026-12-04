import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achei Aventura | Demonstração",
  description: "Piloto de turismo ativo, rotas e mapeamento da Destino Ativo.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/acheiaventura" },
};

export default function AcheiAventuraPage() {
  return <iframe title="Achei Aventura – demonstração" src="/acheiaventura-assets/index.html" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#dfe3e5" }} />;
}

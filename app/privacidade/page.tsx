import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

// MINUTA: revisar com assessoria jurídica antes de publicar e remover o aviso de versão preliminar.
export const metadata: Metadata = { title: "Política de privacidade", alternates: { canonical: "/privacidade" } };

const sections: [string, string][] = [
  ["Quem é responsável", "Destino Ativo Eventos e Turismo Ltda. (Ekonova Adventure), CNPJ 57.263.841/0001-09. Contato: contato@ekonovaadv.com.br."],
  ["Dados da conta e da viagem", "Para inscrição e área do viajante tratamos nome, e-mail, telefone, cidade e endereço, CPF, RG, passaporte, contato de emergência, plano de saúde, reservas, pagamentos e documentos contratuais. A senha é pessoal e não é visível para a equipe."],
  ["Dados de saúde", "Condições de saúde, alergias, medicamentos e restrições alimentares são informados por você para apoiar a segurança durante a atividade e ficam disponíveis à equipe organizadora."],
  ["Localização no app Achei Aventura", "A localização é usada para mostrar sua posição na rota, avisar desvios e gravar o percurso. No app instalado, a coleta continua com a tela apagada enquanto a navegação estiver ativa e termina quando você toca em Parar. A posição e o percurso gravado ficam no aparelho; não são enviados à Ekonova. Eles só saem do aparelho se você exportar o arquivo."],
  ["Serviços de terceiros", "O site é hospedado na Vercel e os dados de conta ficam no Supabase. Sem o mapa salvo no aparelho, as imagens do mapa vêm do OpenStreetMap, que recebe o endereço de rede e a área visualizada. O botão para chegar ao início da rota abre o Google Maps."],
  ["Para que usamos e por quanto tempo", "Usamos os dados para executar a viagem contratada, cumprir obrigações legais e proteger a segurança dos participantes. Mantemos os dados enquanto a conta existir ou pelo prazo exigido por lei."],
  ["Seus direitos", "Pela LGPD você pode pedir acesso, correção, portabilidade, informação sobre compartilhamento e exclusão dos seus dados. Escreva para contato@ekonovaadv.com.br ou use a página Excluir minha conta, em /minha-area/excluir-conta."],
];

export default function PrivacidadePage() {
  return <main><SiteHeader />
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "120px 24px 80px", lineHeight: 1.6 }}>
      <h1>Política de privacidade</h1>
      <p><em>Versão preliminar, em revisão.</em></p>
      {sections.map(([title, text]) => <div key={title}><h2 style={{ fontSize: 22, marginTop: 32 }}>{title}</h2><p>{text}</p></div>)}
    </section>
    <SiteFooter />
  </main>;
}

import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { PageIntro, PageShell } from "@/components/rede/PageShell";

export const Route = createFileRoute("/seguranca")({
  head: () => ({
    meta: [
      { title: "Segurança e privacidade — Rede Solidária Inteligente" },
      { name: "description", content: "Como a Rede Solidária Inteligente cuida dos dados de quem doa, de quem recebe e das instituições." },
      { property: "og:title", content: "Segurança e privacidade — Rede Solidária Inteligente" },
      { property: "og:description", content: "Política de privacidade e direitos previstos na LGPD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SegurancaPage,
});

function Secao({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 md:p-8">
      <h2 className="font-display text-2xl font-bold">
        <span className="text-primary">{n}.</span> {titulo}
      </h2>
      <div className="mt-4 space-y-3 text-muted-foreground [&_strong]:text-foreground [&_h3]:mt-5 [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

function Tabela({ cab, linhas }: { cab: string[]; linhas: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-border text-foreground">
            {cab.map((c) => <th key={c} className="py-2 pr-4 font-semibold">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l) => (
            <tr key={l[0]} className="border-b border-border/60 align-top">
              {l.map((c, i) => <td key={i} className="py-2 pr-4">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SegurancaPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-5 py-12">
        <PageIntro
          etiqueta="Segurança"
          titulo="Política de Privacidade"
          texto="Como cuidamos dos dados de quem doa, de quem precisa de ajuda, dos voluntários e das instituições parceiras."
        />
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-secondary p-4 text-sm">
          <ShieldCheck className="size-5 shrink-0 text-primary" />
          <p>Última atualização: [data]. Este texto está em revisão; os trechos entre [colchetes] ainda serão preenchidos.</p>
        </div>

        <div className="mt-8 space-y-6">
          <Secao n={1} titulo="Quem somos">
            <p>A Rede Solidária Inteligente é uma plataforma que conecta pessoas que querem doar, instituições sociais parceiras do Distrito Federal e pessoas que precisam receber ajuda. As doações não são vendidas nem destinadas a bazares: são entregues gratuitamente a quem precisa, por meio das instituições parceiras.</p>
            <p><strong>Responsável pelos dados (controlador):</strong> [nome da pessoa ou organização responsável], [CPF/CNPJ], [endereço].</p>
            <p><strong>Encarregado(a) de dados (DPO):</strong> [nome] – [e-mail de contato].</p>
          </Secao>

          <Secao n={2} titulo="Quais dados coletamos">
            <p>Coletamos apenas os dados necessários para cada finalidade.</p>
            <h3>Pessoas que precisam de ajuda</h3>
            <ul>
              <li>Nome completo</li><li>Telefone com DDD</li><li>Bairro / região administrativa do DF</li>
              <li>Número de pessoas que moram na casa</li>
              <li>Tipos de itens de que precisa (alimentos, roupas, higiene, material escolar, outros)</li>
              <li>Observações escritas pela própria pessoa (opcional)</li>
              <li>Instituição parceira escolhida para fazer a entrega</li>
              <li>Registro da autorização (consentimento) para envio dos dados à instituição escolhida</li>
            </ul>
            <h3>Doadores</h3>
            <ul><li>Nome</li><li>Telefone ou e-mail</li><li>Tipo e descrição dos itens que deseja doar</li></ul>
            <h3>Voluntários</h3>
            <ul><li>Nome</li><li>Telefone ou e-mail</li><li>Formas como deseja ajudar</li><li>Instituição parceira escolhida</li><li>Bairro de preferência</li></ul>
            <h3>Instituições parceiras</h3>
            <ul>
              <li>Nome da instituição</li><li>Bairro e endereço do ponto de apoio</li><li>Itens necessários e prioridade</li>
              <li>Telefone e horário de atendimento</li><li>Nome do responsável, telefone, bairro e email de acesso da instituição</li>
            </ul>
            <h3>Estatísticas de visita e cookies</h3>
            <p>Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, de onde vieram, país, navegador, sistema operacional e tipo de aparelho, tempo na página, velocidade das páginas e erros. Também registramos os cliques em botões e links, a menos que seu navegador envie um sinal de Global Privacy Control (pedido para não ser rastreado). Essa contagem não usa cookies, não guarda nada no seu aparelho, não guarda endereços IP e não identifica você. Os dados detalhados ficam guardados por 90 dias e os resumos diários por um ano.</p>
            <p>A Lovable coleta esses dados para nós. A <a className="text-primary underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Política de Privacidade da Lovable</a> explica como ela cuida deles.</p>
            <p>Nosso provedor de hospedagem usa um único cookie estritamente necessário. Ele garante que todas as páginas que você abre venham da mesma versão do site. Ele não guarda nenhuma informação sobre você e expira em até 7 dias.</p>
          </Secao>

          <Secao n={3} titulo="Para que usamos os dados">
            <Tabela
              cab={["Dado de", "Finalidade", "Base legal (LGPD, art. 7º)"]}
              linhas={[
                ["Pessoa que precisa de ajuda", "Permitir que a instituição escolhida entre em contato e organize a entrega", "Consentimento (inciso I)"],
                ["Doador", "Indicar instituições e pontos de entrega, e permitir contato sobre a doação", "[Consentimento ou execução de procedimentos a pedido do titular]"],
                ["Voluntário", "Encaminhar o interesse à instituição escolhida para contato", "Consentimento (inciso I)"],
                ["Instituição", "Exibir necessidades e pontos de apoio publicamente", "[Legítimo interesse ou consentimento]"],
              ]}
            />
            <p><strong>Não usamos os dados para:</strong> venda, publicidade, envio de propaganda, criação de perfis ou qualquer finalidade diferente das descritas acima.</p>
          </Secao>

          <Secao n={4} titulo="Com quem compartilhamos">
            <ul>
              <li><strong>Dados de quem precisa de ajuda:</strong> somente com a instituição parceira escolhida pela própria pessoa. <strong>Doadores e visitantes do site nunca veem nome, telefone ou outros dados pessoais dessa pessoa.</strong></li>
              <li><strong>Dados de voluntários:</strong> somente com a instituição escolhida.</li>
              <li><strong>Dados de doadores:</strong> [somente com a instituição que receberá a doação, se necessário].</li>
              <li><strong>Fornecedores de tecnologia:</strong> os dados ficam armazenados em serviço de hospedagem e banco de dados contratado pela plataforma (Lovable Cloud), que atua como operador.</li>
              <li><strong>Autoridades:</strong> quando exigido por lei ou ordem judicial.</li>
            </ul>
            <p>Cada instituição parceira se compromete a usar os dados apenas para organizar a entrega ou o voluntariado e a não repassá-los a terceiros.</p>
          </Secao>

          <Secao n={5} titulo="Por quanto tempo guardamos">
            <Tabela
              cab={["Dado", "Prazo", "Depois do prazo"]}
              linhas={[
                ["Cadastro de quem precisa de ajuda", "[Ex.: até 6 meses após a última entrega ou até o pedido de exclusão]", "Excluído ou anonimizado"],
                ["Contato de doadores", "[Ex.: até 90 dias após a doação]", "Excluído"],
                ["Cadastro de voluntários", "[Ex.: enquanto houver interesse, revisado a cada 12 meses]", "Excluído"],
                ["Dados de instituições", "Enquanto a parceria estiver ativa", "Excluído"],
                ["Registro de consentimento", "[Pelo tempo necessário para comprovar a autorização]", "Excluído"],
                ["Registros de acesso", "[6 meses, se aplicável]", "Excluído"],
              ]}
            />
            <p>Dados anonimizados (sem identificar pessoas), como o número total de doações e de famílias atendidas, podem ser mantidos para mostrar o impacto da rede.</p>
          </Secao>

          <Secao n={6} titulo="Como protegemos os dados">
            <ul>
              <li>Conexão criptografada (HTTPS) em todo o site.</li>
              <li>O cadastro institucional é privado: cada conta acessa apenas seu próprio perfil e publica suas próprias campanhas. Nome da instituição, bairro e informações da campanha são públicos; telefone, responsável e email não aparecem nas campanhas.</li>
              <li>O acesso institucional exige login. Nesta etapa, apenas perfis institucionais e campanhas ficam salvos; pedidos de ajuda, doações e interesses de voluntários ainda não são armazenados nem enviados.</li>
              <li>Coleta mínima: não pedimos CPF, RG nem endereço completo de quem precisa de ajuda.</li>
              <li>[Verificações periódicas de segurança e plano de resposta a incidentes.]</li>
            </ul>
            <p>Em caso de incidente de segurança que possa causar risco ou dano relevante, comunicaremos as pessoas afetadas e a Autoridade Nacional de Proteção de Dados (ANPD), conforme o art. 48 da LGPD.</p>
          </Secao>

          <Secao n={7} titulo="Seus direitos">
            <p>Você pode, a qualquer momento e sem custo (LGPD, art. 18):</p>
            <ul>
              <li>Confirmar se tratamos seus dados e ter acesso a eles;</li><li>Corrigir dados incompletos ou desatualizados;</li>
              <li>Pedir a exclusão dos seus dados;</li><li>Revogar o consentimento;</li><li>Saber com quem seus dados foram compartilhados;</li>
              <li>Pedir anonimização, bloqueio ou portabilidade, quando aplicável;</li><li>Reclamar à ANPD.</li>
            </ul>
            <p><strong>Como pedir:</strong> envie um e-mail para [e-mail de contato] ou [WhatsApp], informando seu nome e o que deseja. Responderemos em até [15 dias].</p>
          </Secao>

          <Secao n={8} titulo="Crianças e adolescentes">
            <p>O cadastro deve ser feito por pessoa maior de 18 anos. Quando o pedido envolver crianças ou adolescentes da família, o responsável legal faz o cadastro, informando apenas o necessário (por exemplo, "roupa para criança de 6 anos"), sem nome ou dados de identificação da criança.</p>
          </Secao>

          <Secao n={9} titulo="Alterações nesta política">
            <p>Podemos atualizar esta política. A versão mais recente fica sempre disponível no site, com a data da última atualização. Mudanças importantes serão avisadas no site.</p>
          </Secao>

          <Secao n={10} titulo="Contato">
            <p><strong>[Nome do responsável]</strong><br />E-mail: [e-mail]<br />Telefone/WhatsApp: [(61) 0000-0000]<br />Brasília – DF</p>
          </Secao>
        </div>
      </section>
    </PageShell>
  );
}

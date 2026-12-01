import Link from "next/link";
import { ReactNode } from "react";

const L = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} prefetch={false}>
    {children}
  </Link>
);

// Histórico de novidades da página inicial do site oficial.
const HISTORICO: [string, ReactNode[]][] = [
  [
    "11/2026",
    [
      <>
        Resultado do{" "}
        <L href="/fiscalizacao/2025/levantamento-ods">
          Levantamento sobre a maturidade da governança do centro de governo
          local
        </L>{" "}
        para a implementação da Agenda 2030 e seus Objetivos do Desenvolvimento
        Sustentável (ODS).
      </>,
    ],
  ],
  [
    "09/2026",
    [
      <>
        Acompanhe o repasse de 20% dos impostos estaduais (ICMS, ITCMD e IPVA)
        ao Fundeb neste{" "}
        <a
          href="https://paineldecontrole.tcees.tc.br/estado/2026/gestaoFiscal/destinacaoFundeb"
          target="_blank"
          rel="noreferrer"
        >
          novo painel
        </a>
        .
      </>,
    ],
  ],
  [
    "07/2026",
    [
      <>
        O painel de{" "}
        <a
          href="https://paineldecontrole.tcees.tc.br/obrigacaoEnvio/2025/monitoramentoDeliberacao/municipios/todos"
          target="_blank"
          rel="noreferrer"
        >
          Monitoramento de Deliberações
        </a>{" "}
        foi aprimorado. Antes restrito aos processos de prestação de contas, o
        painel agora exibe todas as deliberações, independentemente da
        classificação do processo.
      </>,
    ],
  ],
  [
    "06/2026",
    [
      <>
        Inclusão de dados estaduais no painel de empenhos e despesas
        relacionados às emendas individuais impositivas por transferência
        especial (
        <L href="/area-tematica/emendas-parlamentares/despesas">emendas Pix</L>
        ).
      </>,
    ],
  ],
  [
    "05/2026",
    [
      <>
        Melhorias no painel sobre{" "}
        <a
          href="https://paineldecontrole.tcees.tc.br/municipio/2026/vila-velha/previdencia/planoAmortizacao/076E0900002"
          target="_blank"
          rel="noreferrer"
        >
          planos de amortização
        </a>{" "}
        do déficit atuarial nos Regimes Próprios de Previdência Social.
      </>,
    ],
  ],
  [
    "04/2026",
    [
      <>
        Novo painel de{" "}
        <L href="/area-tematica/contratacoes-publicas/atas-registro-precos">
          Atas de Registro de Preços
        </L>{" "}
        que exibe informações sobre as Atas de Registro de Preços celebradas
        pelos órgãos estaduais e municipais do Espírito Santo.
      </>,
    ],
  ],
  [
    "03/2026",
    [
      <>
        Novo painel de{" "}
        <L href="/area-tematica/emendas-parlamentares/comparativo-receitas">
          emendas Pix
        </L>{" "}
        permite comparar os valores transferidos pelo Governo Federal com
        aqueles declarados ao TCE-ES pelo Estado e municípios do Espírito
        Santo.
      </>,
    ],
  ],
  [
    "12/2025",
    [
      <>
        Novo painel sobre os contratos de{" "}
        <L href="/area-tematica/contratacoes-publicas/obras-servicos-engenharia">
          obras e serviços de engenharia
        </L>{" "}
        do Estado e de seus municípios.
      </>,
    ],
  ],
  [
    "11/2025",
    [
      <>
        Observatório do Saneamento Básico agora possui também informações sobre{" "}
        <L href="/area-tematica/saneamento-basico/residuos-solidos">
          limpeza urbana e manejo de resíduos sólidos
        </L>{" "}
        nos 78 municípios do Estado do Espírito Santo. Antes já estavam
        disponíveis informações sobre{" "}
        <L href="/area-tematica/saneamento-basico/agua-esgoto">
          água e esgoto.
        </L>
      </>,
      <>
        Novo painel sobre emendas individuais impositivas por transferência
        especial, conhecidas como{" "}
        <L href="/area-tematica/emendas-parlamentares/emendas">emendas Pix.</L>
      </>,
      <>
        O painel de{" "}
        <L href="/area-tematica/concessao-publica/visao-geral">
          Desestatizações
        </L>{" "}
        (antigo Concessões comuns e PPP) agora exibe também privatizações,
        recebeu novos gráficos e uma página para detalhamento de editais e
        contratos.
      </>,
    ],
  ],
  [
    "10/2025",
    [
      <>
        Novos painéis sobre{" "}
        <L href="/area-tematica/previdencia/visao-geral">
          investimentos dos institutos de previdência
        </L>
        .
      </>,
    ],
  ],
  [
    "09/2025",
    [
      <>
        Novo painel sobre{" "}
        <L href="/area-tematica/atos-de-pessoal/concurso-publico">
          concursos públicos
        </L>
        .
      </>,
    ],
  ],
  [
    "07/2025",
    [
      <>
        Novos painéis sobre atos de{" "}
        <L href="/area-tematica/atos-de-pessoal/admissao">
          admissão de pessoal
        </L>{" "}
        e de{" "}
        <L href="/area-tematica/atos-de-pessoal/concessao">
          concessão de benefícios
        </L>
        .
      </>,
    ],
  ],
  [
    "05/2025",
    [
      <>
        Novo painel sobre{" "}
        <L href="/area-tematica/contratacoes-publicas/contratacoes">
          Contratações
        </L>{" "}
        do Estado e de seus municípios.
      </>,
    ],
  ],
  [
    "12/2024",
    [
      <>
        Índice de Situação Previdenciária dos institutos de previdência do
        estado e dos municípios no ano de 2024.
      </>,
      <>
        Painel sobre o{" "}
        <L href="/fiscalizacao/2023/iegm">
          Índice de Efetividade da Gestão Municipal (IEGM) 2023
        </L>
        .
      </>,
    ],
  ],
  [
    "11/2024",
    [
      <>
        Novo painel sobre{" "}
        <L href="/area-tematica/contratacoes-publicas/instrumentos">
          Instrumentos contratuais
        </L>{" "}
        do Estado e de seus municípios.
      </>,
      <>
        Novo painel sobre segurados do Fundo de Proteção Social dos Militares
        do Estado do Espírito Santo.
      </>,
    ],
  ],
  [
    "10/2024",
    [
      <>
        Inclusão de gráficos comparando a execução orçamentária com as
        projeções atuariais dos institutos de previdência.
      </>,
    ],
  ],
  ["09/2024", [<>Atualização dos painéis de Educação com os dados de 2023.</>]],
];

export default function HistoricoNovidades({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={className}>
      <h3>Histórico</h3>
      {HISTORICO.map(([data, itens]) => (
        <div className="p-2" key={data}>
          <h5 className="mb-1 font-normal">{data}</h5>
          <hr />
          <ul className="styled">
            {itens.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

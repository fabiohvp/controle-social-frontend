import DoughnutChart from "@/components/charts/DoughnutChart";
import CardSkeleton from "@/components/loading/CardSkeleton";
import RankingBarChart from "@/components/charts/RankingBarChart";
import AlertPanel from "@/components/panel/AlertPanel";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { getMunicipios } from "@/shared/municipio";
import Link from "next/link";
import { Suspense } from "react";
import AlertaControleInterno from "../controle-interno/_components/AlertaControleInterno";
import AlertaPortalTransparencia from "../portal-transparencia/_components/AlertaPortalTransparencia";
import AlertaTransparenciaPassiva from "../transparencia-passiva/_components/AlertaTransparenciaPassiva";
import {
  AcaoTransparencia,
  ControllerTransparencia,
  FAIXAS_TRANSPARENCIA,
  RankingEsferaAdministrativa,
  RankingUnidadeGestora,
  getCor,
  getDocumentoTransparencia,
  getFaixa,
  getRankingTransparenciaComFallback,
} from "../_shared/transparencia";
import MapaTransparencia from "./MapaTransparencia";

type Props = {
  acao: AcaoTransparencia;
  ano: string;
  controller: ControllerTransparencia;
};

const SEM_DADOS = (
  <AlertPanel type="warning">
    <strong>Ranking inexistente para esse ano.</strong>
    <br />
    As informações necessárias para a criação do ranking não estão disponíveis.
  </AlertPanel>
);

// a nota do controle interno é pontuada de 0 a 84, convertida para percentual
const PONTUACAO_MAXIMA_CONTROLE_INTERNO = 84;

const ALERTAS: Record<ControllerTransparencia, typeof AlertaControleInterno> = {
  TransparenciaControleInterno: AlertaControleInterno,
  TransparenciaPassiva: AlertaTransparenciaPassiva,
  TransparenciaPortal: AlertaPortalTransparencia,
};

async function Alerta({ ano, controller }: { ano: string; controller: ControllerTransparencia }) {
  const Componente = ALERTAS[controller];
  return <Componente ano={ano} relatorio={await getDocumentoTransparencia(controller, ano)} />;
}

const formatarPercentual = (valor: number) =>
  `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}%`;

/** ranking dos municípios, com skeleton próprio enquanto os dados carregam */
export function RankingMunicipios(props: Props) {
  return (
    <Suspense fallback={<CardSkeleton titulo="Municípios" altura="400px" />}>
      <ConteudoRankingMunicipios {...props} />
    </Suspense>
  );
}

async function ConteudoRankingMunicipios({ acao, ano: anoPedido, controller }: Props) {
  const [{ ano, dados }, municipios] = await Promise.all([
    getRankingTransparenciaComFallback<RankingEsferaAdministrativa>(controller, acao, anoPedido),
    getMunicipios(),
  ]);

  if (!dados?.length) {
    return (
      <>
        <Alerta ano={anoPedido} controller={controller} />
        {SEM_DADOS}
      </>
    );
  }

  const isControleInterno = controller === "TransparenciaControleInterno";
  const itens = dados
    .map((dado) => {
      const municipio = municipios.find((o) => o.codigo === dado.codigoEsferaAdministrativa);
      const valor =
        isControleInterno && dado.valor !== null
          ? (dado.valor * 100) / PONTUACAO_MAXIMA_CONTROLE_INTERNO
          : dado.valor;
      return {
        color: getCor(valor),
        id: dado.idEsferaAdministrativa,
        label: `${dado.posicao}º - ${dado.nomeEsferaAdministrativa}`,
        link: municipio ? `/municipio/${ano}/${municipio.nomeNormalizado}/visao-geral` : undefined,
        nome: dado.nomeEsferaAdministrativa,
        omisso: !dado.valor,
        value: valor ?? 0,
      };
    })
    .sort((a, b) => b.value - a.value || a.nome.localeCompare(b.nome));

  const omissos = itens.filter((o) => o.omisso);
  // no controle interno os omissos não entram no gráfico, apenas na lista
  const barras = isControleInterno ? itens.filter((o) => !o.omisso) : itens;
  const faixas = FAIXAS_TRANSPARENCIA.map((faixa) => ({
    name: faixa.descricao,
    value: itens.filter((o) => !o.omisso && getFaixa(o.value) === faixa).length,
  }));

  return (
    <>
      <Alerta ano={ano} controller={controller} />
      {ano !== anoPedido && (
        <AlertPanel className="min-h-0" type="info">
          Exibindo o resultado de {ano}, último exercício avaliado.
        </AlertPanel>
      )}
      <PanelWithTitle bodyProps={{ className: "block" }} header="Municípios">
        <div className="grid grid-cols-1 items-start gap-2 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <RankingBarChart items={barras} />
          </div>
          <div className="flex min-w-0 flex-col gap-2 lg:col-span-5">
            <DoughnutChart
              colors={FAIXAS_TRANSPARENCIA.map((o) => o.cor)}
              items={faixas}
              label={{ show: false } as any}
              legend={{ show: false }}
              style={{ height: "240px", width: "100%" }}
              tooltip={{ formatter: "{b}<br/><b>{c}</b> município(s) ({d}%)" }}
            />
            {/* legenda em HTML, como no site oficial */}
            <ul className="mx-auto text-sm">
              {FAIXAS_TRANSPARENCIA.map((faixa, i) => (
                <li key={faixa.descricao} className="flex items-center gap-2">
                  <span
                    className="inline-block h-3 w-3 rounded-sm"
                    style={{ backgroundColor: faixa.cor }}
                  />
                  {faixa.descricao}
                  <span className="opacity-60">({faixas[i].value})</span>
                </li>
              ))}
            </ul>
            <MapaTransparencia
              ano={ano}
              itens={itens.map((i) => ({
                cor: i.omisso && isControleInterno ? "#BDBDBD" : i.color,
                nome: i.nome,
                texto: i.omisso ? "Não enviou dados" : formatarPercentual(i.value),
              }))}
            />
            {omissos.length > 0 && (
              <Omissos acao={acao} ano={ano} controller={controller} omissos={omissos} />
            )}
          </div>
        </div>
      </PanelWithTitle>
    </>
  );
}

/** ranking do Estado, com skeleton próprio enquanto os dados carregam */
export function RankingEstado(props: Props) {
  return (
    <Suspense fallback={<CardSkeleton altura="400px" />}>
      <ConteudoRankingEstado {...props} />
    </Suspense>
  );
}

async function ConteudoRankingEstado({ acao, ano: anoPedido, controller }: Props) {
  const { ano, dados } = await getRankingTransparenciaComFallback<RankingUnidadeGestora>(
    controller,
    acao,
    anoPedido
  );

  if (!dados?.length) {
    return (
      <>
        <Alerta ano={anoPedido} controller={controller} />
        {SEM_DADOS}
      </>
    );
  }

  const itens = dados
    .map((dado) => ({
      color: getCor(dado.valor),
      label: `${dado.posicao}º - ${dado.nomeUnidadeGestora}`,
      value: dado.valor ?? 0,
    }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));

  return (
    <>
      <Alerta ano={ano} controller={controller} />
      {ano !== anoPedido && (
        <AlertPanel className="min-h-0" type="info">
          Exibindo o resultado de {ano}, último exercício avaliado.
        </AlertPanel>
      )}
      <PanelWithTitle bodyProps={{ className: "block" }} className="lg:w-2/3" header="Municípios">
        <RankingBarChart items={itens} labelWidth={420} />
      </PanelWithTitle>
    </>
  );
}

type Omisso = { id: number; link?: string; nome: string };

function ListaOmissos({ itens, titulo }: { itens: Omisso[]; titulo: string }) {
  if (!itens.length) return null;
  return (
    <>
      {titulo && (
        <p className="mt-1">
          <strong>{titulo}</strong>
        </p>
      )}
      <ol className="list-decimal pl-6">
        {itens.map((o) => (
          <li key={o.nome}>
            {o.link ? (
              <Link className="underline" href={o.link} prefetch={false}>
                {o.nome}
              </Link>
            ) : (
              o.nome
            )}
          </li>
        ))}
      </ol>
    </>
  );
}

/** Listas de omissos com os mesmos agrupamentos do site oficial */
function Omissos({ acao, ano, controller, omissos }: Props & { omissos: Omisso[] }) {
  if (controller !== "TransparenciaControleInterno") {
    return (
      <AlertPanel className="min-h-0" type="warning">
        <ListaOmissos itens={omissos} titulo="Não enviaram dados ou enviaram parcialmente:" />
      </AlertPanel>
    );
  }

  const em = (ids: number[]) => omissos.filter((o) => ids.includes(o.id));
  const fora = (ids: number[]) => omissos.filter((o) => !ids.includes(o.id));

  if (acao === "GetTransparenciaLegislativo") {
    if (ano === "2020") {
      return (
        <AlertPanel className="min-h-0" type="warning">
          <ListaOmissos itens={em([1, 28])} titulo="Não responderam ao questionário as câmaras de:" />
          <ListaOmissos itens={em([15, 55, 18])} titulo="Iniciaram, mas não finalizaram o questionário as câmaras de:" />
          <ListaOmissos
            itens={fora([1, 28, 15, 55, 18])}
            titulo="Municípios em que se optou por Sistema Único de Controle Interno, situação na qual foi avaliado apenas o instituído no âmbito do Poder Executivo:"
          />
        </AlertPanel>
      );
    }
    return (
      <AlertPanel className="min-h-0" type="warning">
        <p>
          Nos termos da Res. TC 227/2011, as Câmaras Municipais, que funcionam
          exclusivamente com os repasses financeiros efetuados pelo Poder
          Executivo e são sujeitas a limites constitucionais e legais, poderá ser
          dispensável a criação de estrutura própria de controle, para evitar que
          o custo seja maior que o benefício. Esta foi a situação declarada pelas
          seguintes Câmaras Municipais:
        </p>
        <ListaOmissos itens={omissos} titulo="" />
      </AlertPanel>
    );
  }

  if (ano !== "2020") return null;
  return (
    <AlertPanel className="min-h-0" type="warning">
      <ListaOmissos itens={fora([20, 35])} titulo="Não responderam ao questionário as prefeituras de:" />
      <ListaOmissos itens={fora([31, 55, 64, 75])} titulo="Iniciaram, mas não finalizaram o questionário as prefeituras de:" />
    </AlertPanel>
  );
}

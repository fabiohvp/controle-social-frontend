import CarregarCard from "@/components/loading/CarregarCard";
import ExternalLink from "@/components/links/ExternalLink";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { ItemProcesso, getUrlProcesso } from "@/components/processos/processos";
import TabelaProcessos from "@/components/processos/TabelaProcessos";
import { ENV } from "@/shared/env";
import { Esfera, getDadosApiEsfera } from "@/shared/esfera";
import { cache } from "react";

type Props = {
  ano: string;
  esfera: Esfera;
};

const getProcessosEstado = cache(async (ano: number): Promise<ItemProcesso[]> => {
  try {
    const res = await fetch(
      `${ENV.apiUrl}/EsferaAdministrativaControllers/PrestacaoConta/GetProcessosOutrasUnidadesGestoras?idEsferaAdministrativa=81&anoExercicio=${ano}&v=${ENV.apiVersion}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const texto = await res.text();
    return texto ? (JSON.parse(texto) as ItemProcesso[]) : [];
  } catch {
    return [];
  }
});

function CardChefePoder({ titulo, item }: { titulo: string; item?: ItemProcesso }) {
  return (
    <PanelWithTitle bodyProps={{ className: "block" }} className="flex-1" header={titulo}>
      {item ? (
        <dl className="flex flex-col gap-1 text-sm">
          <dt className="font-semibold">Prestação de contas</dt>
          <dd>
            <ExternalLink href={getUrlProcesso(item.processo.id, item.chaveSeguranca)}>
              {item.processo.numeroCompleto}
            </ExternalLink>
          </dd>
          <dt className="font-semibold">Relator</dt>
          <dd>{item.processo.relator || "-"}</dd>
          <dt className="font-semibold">Responsáveis</dt>
          {item.processo.responsaveis.map((r) => (
            <dd className="capitalize" key={r.nome}>
              {r.nome.toLocaleLowerCase("pt-BR")}
            </dd>
          ))}
        </dl>
      ) : (
        <p className="text-sm text-gray-600">Nenhuma prestação de contas autuada para o exercício.</p>
      )}
    </PanelWithTitle>
  );
}

/**
 * Prestações de contas anuais do ente (mesmo conteúdo da aba "Prestação de
 * Contas" do site oficial).
 */
/** junta processos do exercício e do anterior, sem repetir */
function juntarProcessos(atual: ItemProcesso[], anterior: ItemProcesso[]) {
  const vistos = new Set<number>();
  return [...atual, ...anterior].filter((i) => {
    if (vistos.has(i.processo.id)) return false;
    vistos.add(i.processo.id);
    return true;
  });
}

export default function PrestacaoContaRaiz({ ano, esfera }: Props) {
  if (esfera.tipo === "estado") {
    // como no site oficial: junta o exercício e o anterior (a conta do Governador
    // costuma estar no exercício anterior), sem repetir processos
    // sem await: o card mostra o próprio skeleton até os dados chegarem
    const itens = Promise.all([
      getProcessosEstado(Number(ano)),
      getProcessosEstado(Number(ano) - 1),
    ]).then(([atual, anterior]) => juntarProcessos(atual, anterior));
    return (
      <CarregarCard dados={itens} titulo="Outras prestações de contas" altura="300px">
        {(itens) => (
          <PanelWithTitle bodyProps={{ className: "block p-0" }} header="Outras prestações de contas">
            <TabelaProcessos
              colunas={["situacao", "processo", "orgao", "classificacao", "responsaveis", "relator", "deliberacao", "recurso"]}
              itens={itens}
              vazio={`Ainda não há prestações de contas disponíveis para ${ano}.`}
            />
          </PanelWithTitle>
        )}
      </CarregarCard>
    );
  }

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const chefes = getDadosApiEsfera<ItemProcesso[]>(
    esfera,
    Number(ano),
    "PrestacaoConta/GetProcessosPrefeituraECamara"
  );
  const outras = getDadosApiEsfera<ItemProcesso[]>(
    esfera,
    Number(ano),
    "PrestacaoConta/GetProcessosOutrasUnidadesGestoras"
  );

  const isCamara = (item: ItemProcesso) =>
    item.processo.unidadesGestoras.some((ug) => ug.codigo.charAt(3) === "L");

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-2">
        <h4 className="font-normal">
          Prestações de contas de chefes de poder <hr />
        </h4>
        <div className="flex flex-col gap-2 md:flex-row">
          <CarregarCard dados={chefes} className="flex-1" titulo="Prefeitura Municipal" altura="150px">
            {(chefes) => (
              <CardChefePoder
                item={chefes?.find((item) => !isCamara(item))}
                titulo="Prefeitura Municipal"
              />
            )}
          </CarregarCard>
          <CarregarCard
            dados={chefes}
            className="flex-1"
            titulo="Câmara Municipal de Vereadores"
            altura="150px"
          >
            {(chefes) => (
              <CardChefePoder item={chefes?.find(isCamara)} titulo="Câmara Municipal de Vereadores" />
            )}
          </CarregarCard>
        </div>
      </section>
      <CarregarCard dados={outras} titulo="Outras prestações de contas" altura="300px">
        {(outras) => (
          <PanelWithTitle bodyProps={{ className: "block p-0" }} header="Outras prestações de contas">
            <TabelaProcessos
              colunas={[
                "situacao",
                "entrega",
                "analise",
                "processo",
                "orgao",
                "classificacao",
                "responsaveis",
                "relator",
                "deliberacao",
                "recurso",
              ]}
              itens={outras ?? []}
              vazio={`Ainda não há prestações de contas disponíveis para ${ano}.`}
            />
          </PanelWithTitle>
        )}
      </CarregarCard>
    </div>
  );
}

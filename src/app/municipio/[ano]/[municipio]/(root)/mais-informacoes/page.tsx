import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import ExternalLink from "@/components/links/ExternalLink";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { ENV } from "@/shared/env";
import { getDadosApiEsfera, getEsferaMunicipio } from "@/shared/esfera";
import { MultiSerie } from "@/types/Serie";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReactNode, cache } from "react";
import { MunicipioPageProps } from "../../routes";
import MapaEsChart from "@/components/charts/MapaEsChart";

type DadosCompletos = {
  populacao: number | null;
  densidadeDemografica: number | null;
  area: number | null;
  altitude: number | null;
  distanciaCapital: number | null;
  macroRegiao: string | null;
  alunos: number | null;
  prefeito: string | null;
  enderecoPrefeitura: string | null;
  siteOficial: string | null;
  portalTransparenciaExecutivo: string | null;
  numeroVereadores: number | null;
  enderecoCamara: string | null;
  siteCamara: string | null;
  portalTransparenciaLegislativo: string | null;
  codigosUnidadesGestoras: string[];
};

type DadosCadastrais = { sucesso: boolean; dados?: { nome: string; codigo: string } };

const getNomeUnidadeGestora = cache(async (codigo: string) => {
  try {
    const res = await fetch(
      `${ENV.apiUrl}/UnidadeGestoraControllers/Detalhes/GetDadosCadastrais?codigoUnidadeGestora=${codigo}&v=${ENV.apiVersion}`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as DadosCadastrais;
    return json.sucesso && json.dados ? json.dados.nome : null;
  } catch {
    return null;
  }
});

const numero = (valor: number | null, casas = 0) =>
  valor === null || valor === undefined
    ? "-"
    : valor.toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: casas });

const capitalizar = (texto: string | null) =>
  texto && texto !== "NULL"
    ? texto.toLocaleLowerCase("pt-BR").replace(/(^|\s)(\p{L})/gu, (m) => m.toLocaleUpperCase("pt-BR"))
    : "-";

const url = (site: string | null) => (site && /^https?:\/\//.test(site) ? site : site ? `http://${site}` : null);

function Item({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-2 border-b border-dashed py-1 text-sm">
      <dt className="font-semibold">{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Site({ href }: { href: string | null }) {
  const destino = url(href);
  return destino ? <ExternalLink href={destino}>{href}</ExternalLink> : <>-</>;
}

export default async function Page({ params }: { params: Promise<MunicipioPageProps> }) {
  const { ano, municipio } = await params;
  const esfera = await getEsferaMunicipio(municipio);
  if (!esfera) notFound();

  const [dados, evolucao] = await Promise.all([
    getDadosApiEsfera<DadosCompletos>(esfera, Number(ano), "Informacao/getByIdEsferaAdministrativaDadosCompletos"),
    getDadosApiEsfera<MultiSerie>(esfera, Number(ano), "Informacao/GetEvolucaoPopulacaoAlunos"),
  ]);

  const orgaos = (
    await Promise.all(
      (dados?.codigosUnidadesGestoras ?? []).map(async (codigo) => ({
        codigo,
        nome: await getNomeUnidadeGestora(codigo),
      }))
    )
  )
    .filter((o): o is { codigo: string; nome: string } => !!o.nome)
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

  return (
    <div className="grid gap-2 lg:grid-cols-12">
      <PanelWithTitle
        bodyProps={{ className: "block" }}
        className="lg:col-span-4"
        header="Informações geográficas e estatísticas"
      >
        <dl>
          <Item rotulo="População (habitantes):">{numero(dados?.populacao ?? null)}</Item>
          <Item rotulo="Densidade Demográfica (habitantes/km²):">
            {numero(dados?.densidadeDemografica ?? null, 2)}
          </Item>
          <Item rotulo="Área (km²):">{numero(dados?.area ?? null, 2)}</Item>
          <Item rotulo="Altitude (m):">{numero(dados?.altitude ?? null)}</Item>
          <Item rotulo="Distância da Capital (km):">{numero(dados?.distanciaCapital ?? null, 2)}</Item>
          <Item rotulo="Macroregião:">{dados?.macroRegiao ?? "-"}</Item>
          <Item rotulo="Alunos da rede municipal:">{numero(dados?.alunos ?? null)}</Item>
        </dl>
      </PanelWithTitle>

      <PanelWithTitle bodyProps={{ className: "block" }} className="lg:col-span-4" header="Mapa">
        <MapaEsChart aria-label={`Mapa de ${esfera.nome}`} style={{ height: "300px" }} />
      </PanelWithTitle>

      <div className="flex flex-col gap-2 lg:col-span-4">
        <PanelWithTitle bodyProps={{ className: "block" }} header="Prefeitura">
          <dl>
            <Item rotulo="Prefeito:">{capitalizar(dados?.prefeito ?? null)}</Item>
            <Item rotulo="Endereço">{dados?.enderecoPrefeitura || "-"}</Item>
            <Item rotulo="Site oficial:">
              <Site href={dados?.siteOficial ?? null} />
            </Item>
            <Item rotulo="Portal da transparência:">
              <Site href={dados?.portalTransparenciaExecutivo ?? null} />
            </Item>
          </dl>
        </PanelWithTitle>
        <PanelWithTitle bodyProps={{ className: "block" }} header="Câmara Municipal">
          <dl>
            <Item rotulo="Número de Vereadores:">{numero(dados?.numeroVereadores ?? null)}</Item>
            <Item rotulo="Endereço">{dados?.enderecoCamara || "-"}</Item>
            <Item rotulo="Portal da transparência:">
              <Site href={dados?.portalTransparenciaLegislativo ?? null} />
            </Item>
          </dl>
        </PanelWithTitle>
      </div>

      <PanelWithTitle
        bodyProps={{ className: "block" }}
        className="lg:col-span-6"
        header="População e Alunos da rede municipal"
      >
        <MultiSeriesChart dados={evolucao} formato="numero" tipos={["line", "line"]} />
      </PanelWithTitle>

      <PanelWithTitle bodyProps={{ className: "block" }} className="lg:col-span-6" header="Outros Órgãos Públicos">
        {orgaos.length ? (
          <ul className="text-sm">
            {orgaos.map((o) => (
              <li className="border-b border-dashed py-1" key={o.codigo}>
                <Link href={`/unidade-gestora/${o.codigo}`} prefetch={false}>
                  {o.nome}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-600">Sem órgãos cadastrados.</p>
        )}
      </PanelWithTitle>
    </div>
  );
}

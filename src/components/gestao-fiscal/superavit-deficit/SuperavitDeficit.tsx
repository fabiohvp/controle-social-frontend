import DoughnutChart from "@/components/charts/DoughnutChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import NoDataChart from "@/components/charts/NoDataChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { formatCurrency, formatPercent } from "@/formatters/number";
import { EsferaProps, getDadosApiEsfera } from "@/shared/esfera";
import { COLOR } from "@/theme/colors";
import { MultiSerie } from "@/types/Serie";
import AvisoPagina from "../_comum/AvisoPagina";
import CarregarCard from "@/components/loading/CarregarCard";

type ValorDeficit = {
  anoExercicio: number;
  saldoFinal: number;
  saldoFinalExercicioAnterior: number;
  valor: number;
  valorExercicioAnterior: number;
};

type ItemPizza = {
  name: string;
  value: number;
};

type FonteItem = {
  codigoFonteReduzida: string;
  codigoDetalhamento?: string;
  nomeFonteReduzida: string;
  saldoFinal: number;
  saldoFinalExercicioAnterior: number;
};

type TabelaDeficit = {
  vinculadas: FonteItem[];
  naoVinculada: FonteItem[];
  outrasVinculadas?: FonteItem[];
  educacao?: FonteItem[];
  saude?: FonteItem[];
  rpps?: FonteItem[];
  seguridadeSocial?: FonteItem[];
  totalFinal?: number;
  totalFinalAnterior?: number;
  totalVinculadaFinal?: number;
  totalVinculadaFinalAnterior?: number;
  totalNaoVinculadaFinal?: number;
  totalNaoVinculadaFinalAnterior?: number;
  totalEducacaoFinal?: number;
  totalEducacaoFinalAnterior?: number;
  totalSaudeFinal?: number;
  totalSaudeFinalAnterior?: number;
  totalRPPSFinal?: number;
  totalRPPSFinalAnterior?: number;
  totalSeguridadeSocialFinal?: number;
  totalSeguridadeSocialFinalAnterior?: number;
  totalOutrasFinal?: number;
  totalOutrasFinalAnterior?: number;
};

type LinhaDemonstrativo = {
  codigo: string;
  descricao: string;
  atual: number;
  anterior: number;
};

/** Linhas da tabela "Demonstrativo" na mesma ordem e agrupamento do site oficial. */
function linhasDemonstrativo(t: TabelaDeficit): LinhaDemonstrativo[] {
  const linhas: LinhaDemonstrativo[] = [];
  const grupo = (descricao: string, atual?: number, anterior?: number) =>
    linhas.push({ codigo: "", descricao, atual: atual ?? 0, anterior: anterior ?? 0 });
  const fontes = (itens?: FonteItem[]) =>
    itens?.forEach((item) =>
      linhas.push({
        codigo: `${item.codigoFonteReduzida}${item.codigoDetalhamento ?? ""}`,
        descricao: item.nomeFonteReduzida,
        atual: item.saldoFinal,
        anterior: item.saldoFinalExercicioAnterior,
      })
    );

  grupo("FONTES NÃO VINCULADAS", t.totalNaoVinculadaFinal, t.totalNaoVinculadaFinalAnterior);
  fontes(t.naoVinculada);
  grupo("FONTES VINCULADAS", t.totalVinculadaFinal, t.totalVinculadaFinalAnterior);
  grupo("Recursos Vinculados à Educação", t.totalEducacaoFinal, t.totalEducacaoFinalAnterior);
  fontes(t.educacao);
  grupo("Recursos Vinculados à Saúde", t.totalSaudeFinal, t.totalSaudeFinalAnterior);
  fontes(t.saude);
  grupo(
    "Recursos Vinculados à Previdência Social - RPPS",
    t.totalRPPSFinal,
    t.totalRPPSFinalAnterior
  );
  fontes(t.rpps);
  grupo(
    "Recursos Vinculados à Seguridade Social",
    t.totalSeguridadeSocialFinal,
    t.totalSeguridadeSocialFinalAnterior
  );
  fontes(t.seguridadeSocial);
  grupo("Outras Destinações de Recursos", t.totalOutrasFinal, t.totalOutrasFinalAnterior);
  fontes(t.outrasVinculadas ?? t.vinculadas);
  grupo("TOTAL DAS FONTES DE RECURSOS", t.totalFinal, t.totalFinalAnterior);
  return linhas;
}

export default function SuperavitDeficit({
  esfera,
  anoExercicio,
}: EsferaProps) {
  const get = <T,>(recurso: string) =>
    getDadosApiEsfera<T>(esfera, anoExercicio, `BalancoPatrimonial/${recurso}`);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = get<ValorDeficit>("GetValorDeficitSuperavit");
  const vinculadoLivre = get<ItemPizza[]>("GetValorDeficitSuperavitVinculadoLivre");
  const composicaoVinculado = get<ItemPizza[]>("GetValorComposicaoVinculado");
  const evolucaoAnual = get<MultiSerie>("GetEvolucaoAnualDeficitSuperavit");
  const tabela = get<TabelaDeficit>("GetTabelaDeficitSuperavit");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <CarregarCard
        dados={sumario}
        className="md:col-span-4"
        titulo="Superávit/déficit financeiro"
      >
        {(sumario) => {
          const saldo = sumario?.saldoFinal ?? 0;
          const isSuperavit = saldo >= 0;
          return (
          <PanelWithDescription
            className="md:col-span-4"
            titulo="Superávit/déficit financeiro"
            descricao="O superávit financeiro ocorre quando a diferença entre o ativo financeiro e o passivo financeiro é positiva; quando é negativa fica caracterizado o déficit financeiro."
          >
            <div className="flex flex-col items-center justify-center p-4 text-center">
              <span className="text-sm font-semibold uppercase text-gray-500">
                {isSuperavit ? "Superávit Apurado" : "Déficit Apurado"}
              </span>
              <span
                className={`text-2xl font-bold mt-2 ${
                  isSuperavit ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(saldo)}
              </span>
              {sumario?.valor !== undefined && sumario?.valor !== null && (
                <span className="text-xs text-gray-500 mt-1">
                  Relação com a RCL: {formatPercent(sumario.valor)}
                </span>
              )}
              {sumario?.saldoFinalExercicioAnterior !== undefined && (
                <div className="mt-4 pt-3 border-t w-full text-xs text-gray-600 flex justify-between">
                  <span>Ano Anterior</span>
                  <strong
                    className={
                      sumario.saldoFinalExercicioAnterior >= 0
                        ? "text-gray-800"
                        : "text-red-600"
                    }
                  >
                    {formatCurrency(sumario.saldoFinalExercicioAnterior)}
                  </strong>
                </div>
              )}
            </div>
          </PanelWithDescription>
          );
        }}
      </CarregarCard>

      <CarregarCard
        dados={vinculadoLivre}
        className="md:col-span-4"
        titulo="Vinculação dos recursos"
        altura="240px"
      >
        {(vinculadoLivre) => (
          <PanelWithDescription
            className="md:col-span-4"
            titulo="Vinculação dos recursos"
            descricao="Distribuição do resultado financeiro apurado entre fontes de recursos vinculados e recursos livres (não vinculados)."
          >
            {vinculadoLivre?.length ? (
              <DoughnutChart
                items={vinculadoLivre}
                colors={COLOR.padraoRange}
                style={{ height: "240px" }}
              />
            ) : (
              <NoDataChart />
            )}
          </PanelWithDescription>
        )}
      </CarregarCard>

      <CarregarCard
        dados={composicaoVinculado}
        className="md:col-span-4"
        titulo="Composição dos recursos vinculados"
        altura="240px"
      >
        {(composicaoVinculado) => (
          <PanelWithDescription
            className="md:col-span-4"
            titulo="Composição dos recursos vinculados"
            descricao="Abertura por destinação dos recursos vinculados (Educação, Saúde, RPPS, Assistência, etc.)."
          >
            {composicaoVinculado?.length ? (
              <DoughnutChart
                items={composicaoVinculado}
                colors={COLOR.padraoRange}
                style={{ height: "240px" }}
              />
            ) : (
              <NoDataChart />
            )}
          </PanelWithDescription>
        )}
      </CarregarCard>

      <CarregarCard
        dados={evolucaoAnual}
        className="md:col-span-12"
        titulo="Evolução anual do superávit/déficit"
        altura="250px"
      >
        {(evolucaoAnual) => (
          <PanelWithDescription
            className="md:col-span-12"
            titulo="Evolução anual do superávit/déficit"
            descricao="Possibilita observar a evolução do superávit/déficit."
          >
            <MultiSeriesChart
              dados={evolucaoAnual}
              tipos={["bar", "bar", "line"]}
              cores={["#636F78", "#607D8B", "#3D4C57"]}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>

      <CarregarCard
        dados={tabela}
        className="md:col-span-12"
        titulo="Demonstrativo"
        altura="300px"
      >
        {(tabela) =>
          tabela && (
            <PanelWithDescription
              className="md:col-span-12"
              titulo="Demonstrativo"
              descricao="Valores apurados por fonte de recursos no exercício e no exercício anterior."
            >
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-100 text-gray-700 font-semibold border-b">
                    <tr>
                      <th className="p-2">Código</th>
                      <th className="p-2">Descrição</th>
                      <th className="p-2 text-right">Exercício Anterior (R$)</th>
                      <th className="p-2 text-right">Exercício Atual (R$)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {linhasDemonstrativo(tabela).map((linha, idx) => (
                      <tr
                        key={idx}
                        className={`border-b hover:bg-gray-50 ${linha.codigo ? "" : "font-bold"}`}
                      >
                        <td className="p-2 font-mono">{linha.codigo}</td>
                        <td className="p-2">{linha.descricao}</td>
                        <td className="p-2 text-right">{formatCurrency(linha.anterior)}</td>
                        <td className="p-2 text-right">{formatCurrency(linha.atual)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PanelWithDescription>
          )
        }
      </CarregarCard>

      <AvisoPagina>
        Os dados do Balanço Patrimonial e apuração do Superávit/Déficit
        Financeiro são obtidos a partir dos demonstrativos contábeis encaminhados
        pelo ente ao TCE-ES via sistema CidadES, em cumprimento às diretrizes da
        Lei 4.320/64 e da LRF.
      </AvisoPagina>
    </div>
  );
}

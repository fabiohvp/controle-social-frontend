import FolhaDonutChart from "@/app/folha-de-pagamento/_components/visao-geral/FolhaDonutChart";
import NoDataChart from "@/components/charts/NoDataChart";
import DespesaPppLogo from "@/components/images/logos/DespesaPppLogo";
import ExternalLink from "@/components/links/ExternalLink";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import { formatInt, formatMoneyKMB } from "@/formatters/number";
import { getAnoAtual } from "@/shared/date";
import { COLOR } from "@/theme/colors";
import BarrasHorizontais from "@/components/charts/BarrasCorUnicaChart";
import MapaDesestatizacao from "../_components/MapaDesestatizacao";
import PainelValorQuantidade from "../_components/PainelValorQuantidade";
import {
  ConcessaoSumario,
  EsferasConcessao,
  ItemNomeValor,
  ValorQuantidade,
  getConcessaoPublica,
} from "../_components/concessaoApi";

type ResumoCards = {
  quantidadeConcedentes: number;
  quantidadeContratos: number;
  quantidadeProcessos: number;
  quantidadeConcessao: number;
  valorConcessao: number;
  valorBeneficios: number;
};

type ItemPizza = { name: string; value: number; monetaryValue?: number };

const URL_DADOS_ABERTOS =
  "https://dados.es.gov.br/dataset/tcees-concessoes-comuns-e-ppp-controle-externo-tce-es/resource/c7425897-01d3-4db4-bdde-741fdd2ba236";

/** cor das barras do legado (Fim de vigência usa o tom mais escuro) */
const COR_BARRA = COLOR.padraoNivel3;
const COR_FIM_VIGENCIA = COLOR.padraoNivel4;

function Card({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded border bg-white p-3 text-center shadow-sm">
      <span className="text-sm text-gray-600">{titulo}</span>
      <span className="text-2xl font-bold text-gray-800">{valor}</span>
    </div>
  );
}

export default async function Page() {
  const q = "codigoEsfera=null";
  const [
    cards,
    tipos,
    situacoes,
    concedentes,
    microrregioes,
    esferas,
    sumario,
    concessionarios,
    processos,
    setores,
    servicos,
    verificadores,
    estruturadoras,
    vencedores,
    fimVigencia,
  ] = await Promise.all([
    getConcessaoPublica<ResumoCards>(`GetResumoCards?${q}`),
    getConcessaoPublica<ItemPizza[]>(`GetTipoConcessao?${q}`),
    getConcessaoPublica<ItemPizza[]>(`GetSituacao?${q}`),
    getConcessaoPublica<ItemNomeValor[]>(`GetFaixaPoderConcedente?${q}`),
    getConcessaoPublica<ValorQuantidade>(`GetQuantidadeMicrorregioes?${q}`),
    getConcessaoPublica<EsferasConcessao>(
      "GetEsferasConcessao?filtroSituacao=&filtrosTipoServico=Todos%20os%20servi%C3%A7os"
    ),
    getConcessaoPublica<ConcessaoSumario[]>("GetSumarioModal?tipo=concessao"),
    getConcessaoPublica<ValorQuantidade>(`GetTopConcessionaria?${q}`),
    getConcessaoPublica<ItemNomeValor[]>(`GetQuantidadeProcessos?${q}`),
    getConcessaoPublica<ValorQuantidade>(`GetSetores?${q}`),
    getConcessaoPublica<ItemNomeValor[]>(`GetServicos?${q}`),
    getConcessaoPublica<ValorQuantidade>("GetVerificadoresIndependentes"),
    getConcessaoPublica<ItemNomeValor[]>("GetEntidadesEstruturadoras"),
    getConcessaoPublica<ValorQuantidade>("GetVencedoresCertame"),
    getConcessaoPublica<ItemNomeValor[]>(`GetFaixaPoderAnoAssinatura?${q}`),
  ]);

  const pizza = (items: ItemPizza[] | null) =>
    items?.length ? (
      <FolhaDonutChart
        items={items.map(({ name, value }) => ({ name, value }))}
        tipo="inteiro"
        colors={COLOR.padraoRange}
      />
    ) : (
      <NoDataChart />
    );

  const barras = (items: ItemNomeValor[] | null, cor = COR_BARRA) => (
    <BarrasHorizontais items={(items ?? []).slice(0, 10)} cor={cor} />
  );

  return (
    <div className="flex flex-col gap-4">
      <PanelWithTitleCollapsible
        header="Concessões comuns, parcerias público-privadas e privatizações"
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          <p>
            <span className="font-bold">Concessão comum</span>, regida pela Lei
            8.987/95, é um contrato através do qual o Poder Público transfere a
            execução de determinado serviço público ao particular, selecionado
            em prévia licitação, que assumirá, por prazo certo e por sua conta e
            risco, a gestão de projeto autossustentável (remunerado por tarifa
            paga pelo usuário do serviço).
          </p>
          <p className="mt-2">
            Já as{" "}
            <span className="font-bold">PPP (Parceria Público-Privada)</span>{" "}
            são concessões regidas pela Lei 11.079/04 e se dividem em:
          </p>
          <ul className="styled mt-2">
            <li>
              <p>
                <span className="font-bold">PPP patrocinada</span>: concessão de
                serviços públicos ou de obras públicas, quando envolver,
                adicionalmente à tarifa cobrada dos usuários, contraprestação
                pecuniária do parceiro público ao parceiro privado.
              </p>
            </li>
            <li>
              <p>
                <span className="font-bold">PPP administrativa</span>: contrato
                de prestação de serviços de que a Administração Pública seja a
                usuária direta ou indireta, ainda que envolva execução de obra
                ou fornecimento e instalação de bens. A concessionária não é
                remunerada mediante tarifas, mas através de contraprestação paga
                pelo Poder Público.
              </p>
            </li>
          </ul>
          <p className="mt-2">
            <span className="font-bold">Privatizações</span>: processo de venda
            de uma empresa ou instituição do setor público para o setor privado.
          </p>
        </div>
        <div className="center w-4/12">
          <DespesaPppLogo />
        </div>
      </PanelWithTitleCollapsible>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
        <Card
          titulo="Desestatizações"
          valor={formatInt(cards?.quantidadeConcessao ?? 0)}
        />
        <Card
          titulo="Valor dos contratos"
          valor={formatMoneyKMB(cards?.valorConcessao ?? 0)}
        />
        <Card
          titulo="Concedentes"
          valor={formatInt(cards?.quantidadeConcedentes ?? 0)}
        />
        <Card
          titulo="Processos de fiscalização"
          valor={formatInt(cards?.quantidadeProcessos ?? 0)}
        />
        <Card
          titulo="Benefícios quantitativos:"
          valor={formatMoneyKMB(cards?.valorBeneficios ?? 0)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PanelWithTitle header="Tipos de desestatização">
          {pizza(tipos)}
        </PanelWithTitle>
        <PanelWithTitle header="Situações de licitações e contratos">
          {pizza(situacoes)}
        </PanelWithTitle>
        <PanelWithTitle header="Concedentes">{barras(concedentes)}</PanelWithTitle>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PainelValorQuantidade titulo="Microrregiões" dados={microrregioes} />
        <MapaDesestatizacao
          ano={getAnoAtual() - 1}
          esferas={esferas}
          sumario={sumario ?? []}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PainelValorQuantidade titulo="Concessionários" dados={concessionarios} />
        <PanelWithTitle header="Processos de fiscalização por tipos de serviços concedidos">
          {barras(processos)}
        </PanelWithTitle>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PainelValorQuantidade
          titulo="Desestatização por tipos de setores"
          dados={setores}
        />
        <PanelWithTitle header="Desestatização por tipos de serviços">
          {barras(servicos)}
        </PanelWithTitle>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PainelValorQuantidade
          titulo="Verificadores independentes"
          dados={verificadores}
        />
        <PanelWithTitle header="Entidades estruturadoras">
          {barras(estruturadoras)}
        </PanelWithTitle>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PainelValorQuantidade titulo="Vencedores do certame" dados={vencedores} />
        <PanelWithTitle header="Fim de vigência dos contratos">
          <BarrasHorizontais
            items={fimVigencia ?? []}
            cor={COR_FIM_VIGENCIA}
            vertical
          />
        </PanelWithTitle>
      </div>

      <p>
        Para ter acesso aos dados abertos de Desestatizações{" "}
        <ExternalLink className="inline-flex" href={URL_DADOS_ABERTOS}>
          clique aqui
        </ExternalLink>
        .
      </p>
    </div>
  );
}

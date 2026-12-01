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
import CarregarCard from "@/components/loading/CarregarCard";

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

export default function Page() {
  const q = "codigoEsfera=null";
  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const cards = getConcessaoPublica<ResumoCards>(`GetResumoCards?${q}`);
  const tipos = getConcessaoPublica<ItemPizza[]>(`GetTipoConcessao?${q}`);
  const situacoes = getConcessaoPublica<ItemPizza[]>(`GetSituacao?${q}`);
  const concedentes = getConcessaoPublica<ItemNomeValor[]>(`GetFaixaPoderConcedente?${q}`);
  const microrregioes = getConcessaoPublica<ValorQuantidade>(`GetQuantidadeMicrorregioes?${q}`);
  const esferas = getConcessaoPublica<EsferasConcessao>(
      "GetEsferasConcessao?filtroSituacao=&filtrosTipoServico=Todos%20os%20servi%C3%A7os"
    );
  const sumario = getConcessaoPublica<ConcessaoSumario[]>("GetSumarioModal?tipo=concessao");
  const concessionarios = getConcessaoPublica<ValorQuantidade>(`GetTopConcessionaria?${q}`);
  const processos = getConcessaoPublica<ItemNomeValor[]>(`GetQuantidadeProcessos?${q}`);
  const setores = getConcessaoPublica<ValorQuantidade>(`GetSetores?${q}`);
  const servicos = getConcessaoPublica<ItemNomeValor[]>(`GetServicos?${q}`);
  const verificadores = getConcessaoPublica<ValorQuantidade>("GetVerificadoresIndependentes");
  const estruturadoras = getConcessaoPublica<ItemNomeValor[]>("GetEntidadesEstruturadoras");
  const vencedores = getConcessaoPublica<ValorQuantidade>("GetVencedoresCertame");
  const fimVigencia = getConcessaoPublica<ItemNomeValor[]>(`GetFaixaPoderAnoAssinatura?${q}`);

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
        <CarregarCard
          dados={cards}
          titulo="Desestatizações"
          altura="60px"
        >
          {(cards) => (
            <Card
              titulo="Desestatizações"
              valor={formatInt(cards?.quantidadeConcessao ?? 0)}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={cards}
          titulo="Valor dos contratos"
          altura="60px"
        >
          {(cards) => (
            <Card
              titulo="Valor dos contratos"
              valor={formatMoneyKMB(cards?.valorConcessao ?? 0)}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={cards}
          titulo="Concedentes"
          altura="60px"
        >
          {(cards) => (
            <Card
              titulo="Concedentes"
              valor={formatInt(cards?.quantidadeConcedentes ?? 0)}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={cards}
          titulo="Processos de fiscalização"
          altura="60px"
        >
          {(cards) => (
            <Card
              titulo="Processos de fiscalização"
              valor={formatInt(cards?.quantidadeProcessos ?? 0)}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={cards}
          titulo="Benefícios quantitativos:"
          altura="60px"
        >
          {(cards) => (
            <Card
              titulo="Benefícios quantitativos:"
              valor={formatMoneyKMB(cards?.valorBeneficios ?? 0)}
            />
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <CarregarCard
          dados={tipos}
          titulo="Tipos de desestatização"
          altura="250px"
        >
          {(tipos) => (
            <PanelWithTitle header="Tipos de desestatização">
              {pizza(tipos)}
            </PanelWithTitle>
          )}
        </CarregarCard>
        <CarregarCard
          dados={situacoes}
          titulo="Situações de licitações e contratos"
          altura="250px"
        >
          {(situacoes) => (
            <PanelWithTitle header="Situações de licitações e contratos">
              {pizza(situacoes)}
            </PanelWithTitle>
          )}
        </CarregarCard>
        <CarregarCard
          dados={concedentes}
          titulo="Concedentes"
          altura="250px"
        >
          {(concedentes) => (
            <PanelWithTitle header="Concedentes">{barras(concedentes)}</PanelWithTitle>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CarregarCard
          dados={microrregioes}
          titulo="Microrregiões"
          altura="250px"
        >
          {(microrregioes) => (
            <PainelValorQuantidade titulo="Microrregiões" dados={microrregioes} />
          )}
        </CarregarCard>
        <CarregarCard
          dados={Promise.all([esferas, sumario])}
          altura="300px"
        >
          {([esferas, sumario]) => (
            <MapaDesestatizacao
              ano={getAnoAtual() - 1}
              esferas={esferas}
              sumario={sumario ?? []}
            />
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CarregarCard
          dados={concessionarios}
          titulo="Concessionários"
          altura="250px"
        >
          {(concessionarios) => (
            <PainelValorQuantidade titulo="Concessionários" dados={concessionarios} />
          )}
        </CarregarCard>
        <CarregarCard
          dados={processos}
          titulo="Processos de fiscalização por tipos de serviços concedidos"
          altura="250px"
        >
          {(processos) => (
            <PanelWithTitle header="Processos de fiscalização por tipos de serviços concedidos">
              {barras(processos)}
            </PanelWithTitle>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CarregarCard
          dados={setores}
          titulo="Desestatização por tipos de setores"
          altura="250px"
        >
          {(setores) => (
            <PainelValorQuantidade
              titulo="Desestatização por tipos de setores"
              dados={setores}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={servicos}
          titulo="Desestatização por tipos de serviços"
          altura="250px"
        >
          {(servicos) => (
            <PanelWithTitle header="Desestatização por tipos de serviços">
              {barras(servicos)}
            </PanelWithTitle>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CarregarCard
          dados={verificadores}
          titulo="Verificadores independentes"
          altura="250px"
        >
          {(verificadores) => (
            <PainelValorQuantidade
              titulo="Verificadores independentes"
              dados={verificadores}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={estruturadoras}
          titulo="Entidades estruturadoras"
          altura="250px"
        >
          {(estruturadoras) => (
            <PanelWithTitle header="Entidades estruturadoras">
              {barras(estruturadoras)}
            </PanelWithTitle>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CarregarCard
          dados={vencedores}
          titulo="Vencedores do certame"
          altura="250px"
        >
          {(vencedores) => (
            <PainelValorQuantidade titulo="Vencedores do certame" dados={vencedores} />
          )}
        </CarregarCard>
        <CarregarCard
          dados={fimVigencia}
          titulo="Fim de vigência dos contratos"
          altura="250px"
        >
          {(fimVigencia) => (
            <PanelWithTitle header="Fim de vigência dos contratos">
              <BarrasHorizontais
                items={fimVigencia ?? []}
                cor={COR_FIM_VIGENCIA}
                vertical
              />
            </PanelWithTitle>
          )}
        </CarregarCard>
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

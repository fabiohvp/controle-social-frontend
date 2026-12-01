import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import { MultiSerie, SerieItem } from "@/types/Serie";
import { getDadosLimiteDespesaReceita } from "../../_gestao/api";
import {
  Aviso,
  CartaoLimite,
  CartaoMulti,
  CartaoSerie,
  CartaoValores,
  Pagina,
} from "../../_gestao/Cartoes";
import CarregarCard from "@/components/loading/CarregarCard";

/* Site oficial: Estado > Gestão fiscal > Despesas correntes x receitas correntes (DespesasReceitas$1) */

const DESCRICAO_RELACAO =
  "A relação entre despesas correntes e receitas correntes é apurada em 12 meses móveis. As despesas correntes não devem superar 95% das receitas correntes.";

type Limite = { valorApurado: string; valorAlerta: number; valorMaximo: number };
type Valores = { receitaCorrente: number; despesaCorrente: number };

/** "valorApurado" vem como texto pt-BR ("76,32") */
function getApurado(limite: Limite | null) {
  const apurado = limite ? Number(limite.valorApurado.replace(",", ".")) : null;
  return apurado !== null && !Number.isNaN(apurado) ? apurado : null;
}

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  const anoExercicio = Number(ano);
  const get = <T,>(metodo: string) =>
    getDadosLimiteDespesaReceita<T>(anoExercicio, metodo);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const limite = get<Limite>("GetLimiteDespesaReceita");
  const relacaoMensal = get<SerieItem[]>("GetEvolucaoMensalLimiteDespesaReceita");
  const relacaoAnual = get<SerieItem[]>("GetEvolucaoAnualLimiteDespesaReceita");
  const valores = get<Valores>("GetValorDespesaReceita");
  const valoresMensal = get<MultiSerie>("GetEvolucaoMensalValorDespesaReceita");
  const valoresAnual = get<MultiSerie>("GetEvolucaoAnualValorDespesaReceita");

  return (
    <Pagina>
      <CarregarCard
        dados={limite}
        className="md:col-span-4"
        titulo="Relação despesas correntes x receitas correntes"
      >
        {(limite) => (
          <CartaoLimite
            titulo="Relação despesas correntes x receitas correntes"
            descricao="As despesas correntes não devem superar 95% das receitas correntes. Mesmo não atingindo essa relação, caso as despesas correntes superem 85% das receitas correntes, o mecanismo de ajuste fiscal já pode ser adotado (art. 167-A da Constituição Federal de 1988)."
            percentual={getApurado(limite)}
            tipo="maximo"
            limite={limite?.valorMaximo ?? 95}
            alerta={limite?.valorAlerta ?? 85}
            base="das receitas correntes"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={relacaoMensal}
        className="md:col-span-8"
        titulo="Evolução mensal da relação entre despesas correntes e receitas correntes"
        altura="250px"
      >
        {(relacaoMensal) => (
          <CartaoSerie
            largura={8}
            titulo="Evolução mensal da relação entre despesas correntes e receitas correntes"
            descricao={DESCRICAO_RELACAO}
            dados={relacaoMensal}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={relacaoAnual}
        className="md:col-span-12"
        titulo="Evolução anual da relação entre despesas correntes e receitas correntes"
        altura="250px"
      >
        {(relacaoAnual) => (
          <CartaoSerie
            largura={12}
            titulo="Evolução anual da relação entre despesas correntes e receitas correntes"
            descricao={DESCRICAO_RELACAO}
            dados={relacaoAnual}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={valores}
        className="md:col-span-4"
        titulo="Despesas correntes e receitas correntes"
        altura="140px"
      >
        {(valores) => (
          <CartaoValores
            titulo="Despesas correntes e receitas correntes"
            descricao="A relação percentual é obtida a partir dos valores de despesas correntes e receitas correntes aqui apresentados."
            itens={[
              { rotulo: "Despesa corrente", valor: valores?.despesaCorrente },
              { rotulo: "Receita corrente", valor: valores?.receitaCorrente },
            ]}
            ano={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={valoresMensal}
        className="md:col-span-8"
        titulo="Evolução mensal de despesas correntes e receitas correntes"
        altura="250px"
      >
        {(valoresMensal) => (
          <CartaoMulti
            largura={8}
            titulo="Evolução mensal de despesas correntes e receitas correntes"
            cores={["#8AA2AD", "#607D8B"]}
            descricao="Evolução das despesas correntes e das receitas correntes."
            dados={valoresMensal}
            tipos={["line", "line"]}
            corrigirIpca={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={valoresAnual}
        className="md:col-span-12"
        titulo="Evolução anual de despesas correntes e receitas correntes"
        altura="250px"
      >
        {(valoresAnual) => (
          <CartaoMulti
            largura={12}
            titulo="Evolução anual de despesas correntes e receitas correntes"
            cores={["#8AA2AD", "#607D8B"]}
            descricao="Evolução das despesas correntes e das receitas correntes."
            dados={valoresAnual}
            tipos={["bar", "bar"]}
          />
        )}
      </CarregarCard>
      <Aviso>
        A apuração da relação entre a receita corrente e a despesa corrente
        considera 12 (doze) meses móveis no mesmo formato da apuração da Receita
        Corrente Líquida - RCL e da despesa total com pessoal apurada para fins
        dos limites previstos na Lei de Responsabilidade Fiscal - LRF.
        <br />
        Para fins de cálculo, foram utilizados os dados das receitas correntes e
        despesas correntes, exceto intraorçamentárias (Nota Técnica 005/2021 da
        Secretaria Geral de Controle Externo do TCE-ES).
      </Aviso>
    </Pagina>
  );
}

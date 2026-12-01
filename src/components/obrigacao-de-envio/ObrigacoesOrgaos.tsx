import CarregarCard from "@/components/loading/CarregarCard";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { Esfera, getDadosApiEsfera } from "@/shared/esfera";
import Link from "next/link";
import { FaCheckCircle, FaExclamationCircle, FaTimesCircle } from "react-icons/fa";

type Sigla = "PCA" | "PCM" | "PCF" | "RCO" | "RCB" | "Atos";

type ObrigacaoOrgao = {
  codigo: string;
  nome: string;
  pcaGovernoEnviado?: boolean | null;
} & Partial<Record<`envia${Sigla}` | `emDia${Sigla}` | `comAtraso${Sigla}` | `comDebito${Sigla}`, boolean>>;

type Props = { ano: string; esfera: Esfera };

const SITUACOES = {
  emDia: { icone: FaCheckCircle, classe: "text-green-600", texto: "Em dia" },
  comAtraso: { icone: FaExclamationCircle, classe: "text-yellow-500", texto: "Com atraso" },
  comDebito: { icone: FaTimesCircle, classe: "text-COLOR-negativo", texto: "Com débito" },
} as const;

function getSituacao(o: ObrigacaoOrgao, sigla: Sigla) {
  if (o[`comDebito${sigla}`]) return SITUACOES.comDebito;
  if (o[`comAtraso${sigla}`]) return SITUACOES.comAtraso;
  if (o[`emDia${sigla}`]) return SITUACOES.emDia;
  return null;
}

function Situacao({ obrigacao, sigla }: { obrigacao: ObrigacaoOrgao; sigla: Sigla }) {
  const situacao = getSituacao(obrigacao, sigla);
  if (!situacao) return null;
  const Icone = situacao.icone;
  return (
    <span aria-label={situacao.texto} className="inline-flex" role="img" title={situacao.texto}>
      <Icone className={situacao.classe} />
    </span>
  );
}

const COLUNAS: { sigla: Sigla; titulo: string }[] = [
  { sigla: "PCA", titulo: "Prestação de contas anual" },
  { sigla: "PCM", titulo: "Prestação de contas mensal" },
  { sigla: "PCF", titulo: "Folha de pagamento" },
  { sigla: "RCO", titulo: "Contratação" },
  { sigla: "RCB", titulo: "Concessão" },
];

function CardChefePoder({ titulo, obrigacao }: { titulo: string; obrigacao?: ObrigacaoOrgao }) {
  const itens: { sigla: Sigla; texto: string }[] = [];
  if (obrigacao) {
    if (obrigacao.enviaPCA) itens.push({ sigla: "PCA", texto: "PCA - Prestação de Contas Anual - Gestão" });
    if (obrigacao.enviaPCA && obrigacao.pcaGovernoEnviado !== null && obrigacao.pcaGovernoEnviado !== undefined)
      itens.push({ sigla: "PCA", texto: "PCA - Prestação de Contas Anual - Governo" });
    if (obrigacao.enviaPCM) itens.push({ sigla: "PCM", texto: "PCM - Prestação de Contas Mensal" });
    if (obrigacao.enviaPCF) itens.push({ sigla: "PCF", texto: "Folha de Pagamento" });
    if (obrigacao.enviaRCO) itens.push({ sigla: "RCO", texto: "Contratação" });
    if (obrigacao.enviaRCB) itens.push({ sigla: "RCB", texto: "Concessão" });
  }
  return (
    <PanelWithTitle bodyProps={{ className: "block" }} className="flex-1" header={titulo}>
      {itens.length ? (
        <ul className="text-sm">
          {itens.map((i) => (
            <li className="flex items-center justify-between border-b border-dashed py-1" key={i.texto}>
              <span>{i.texto}</span>
              <Situacao obrigacao={obrigacao!} sigla={i.sigla} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-600">Sem informações de remessas.</p>
      )}
    </PanelWithTitle>
  );
}

/** Situação das remessas obrigatórias de cada órgão do ente ao TCE-ES */
export default function ObrigacoesOrgaos({ ano, esfera }: Props) {
  // o site oficial consulta o MunicipioControllers também para o Estado (id 81)
  const ente: Esfera = { ...esfera, tipo: "municipio" };
  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const chefes =
    esfera.tipo === "municipio"
      ? getDadosApiEsfera<ObrigacaoOrgao[]>(ente, Number(ano), "ObrigacaoEnvio/GetObrigacaoEnvioPrefeituraECamara")
      : Promise.resolve(null);
  const orgaos = getDadosApiEsfera<ObrigacaoOrgao[]>(
    ente,
    Number(ano),
    "ObrigacaoEnvio/GetObrigacaoEnvioOutrasUnidadesGestoras"
  ).then((outros) => [...(outros ?? [])].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")));

  const isCamara = (o: ObrigacaoOrgao) => o.codigo.charAt(3) === "L";

  return (
    <div className="flex flex-col gap-4">
      {esfera.tipo === "municipio" && (
        <section className="flex flex-col gap-2">
          <h4 className="font-normal">
            Situações das remessas de dados obrigatórias dos órgãos públicos do município para o Tribunal de Contas
            <hr />
          </h4>
          <div className="flex flex-col gap-2 md:flex-row">
            <CarregarCard dados={chefes} className="flex-1" titulo="Prefeitura Municipal" altura="120px">
              {(chefes) => (
                <CardChefePoder obrigacao={chefes?.find((o) => !isCamara(o))} titulo="Prefeitura Municipal" />
              )}
            </CarregarCard>
            <CarregarCard dados={chefes} className="flex-1" titulo="Câmara Municipal de Vereadores" altura="120px">
              {(chefes) => (
                <CardChefePoder obrigacao={chefes?.find(isCamara)} titulo="Câmara Municipal de Vereadores" />
              )}
            </CarregarCard>
          </div>
        </section>
      )}
      <CarregarCard dados={orgaos} titulo="Outros órgãos públicos" altura="300px">
        {(orgaos) => (
          <PanelWithTitle bodyProps={{ className: "block p-0" }} header="Outros órgãos públicos">
            {orgaos.length ? (
              <div className="w-full overflow-x-auto">
                <table className="table responsive w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left">Nome</th>
                      {COLUNAS.map((c) => (
                        <th key={c.sigla}>{c.titulo}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orgaos.map((o, index) => (
                      <tr className={index % 2 === 0 ? "even" : "odd"} key={o.codigo}>
                        <td data-label="Nome">
                          <Link href={`/unidade-gestora/${o.codigo}`} prefetch={false}>
                            {o.nome}
                          </Link>
                        </td>
                        {COLUNAS.map((c) => (
                          <td className="text-center" data-label={c.titulo} key={c.sigla}>
                            {o[`envia${c.sigla}`] && <Situacao obrigacao={o} sigla={c.sigla} />}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="p-2 text-sm text-gray-600">Ainda não há informações de remessas para {ano}.</p>
            )}
          </PanelWithTitle>
        )}
      </CarregarCard>
    </div>
  );
}

import CarregarCard from "@/components/loading/CarregarCard";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import AlertPanel from "@/components/panel/AlertPanel";
import { formatNomeProprio } from "@/formatters/string";
import { ENV } from "@/shared/env";
import { getEsferaMunicipio } from "@/shared/esfera";
import { COLOR } from "@/theme/colors";
import { notFound } from "next/navigation";
import { JulgamentoDeContaPageProps } from "../../routes";
import BreadcrumbMunicipio from "./BreadcrumbMunicipio";

type ParecerPrevioMunicipio = {
  anoReferencia: number;
  anoParecerPrevio: number;
  numeroParecerPrevio: number;
  responsaveis: string[];
  resultado: string[];
  dataJuldamento: string[];
  dataAutuacao: string[];
  dataDeliberacaoTCE: string[];
  resultadoJulgamento: string[];
};

async function getPareceres(codigo: string) {
  try {
    const res = await fetch(
      `${ENV.apiUrl}/PrestacaoContaControllers/JulgamentoConta/GetParecerPrevioMunicipio?codigoEsferaAdministrativa=${codigo}`
    );
    return res.ok ? ((await res.json()) as ParecerPrevioMunicipio[]) : [];
  } catch {
    return [];
  }
}

function Resultado({ valor }: { valor?: string }) {
  if (!valor || valor === "-") return <>-</>;
  const cor = /reprova|rejei/i.test(valor) ? COLOR.negativo : COLOR.positivo;
  return (
    <span className="font-semibold" style={{ color: cor }}>
      {valor}
    </span>
  );
}

/** Uma linha por valor do responsável (a API devolve listas paralelas). */
function Celula({ valores, children }: { valores: string[]; children?: (v: string) => React.ReactNode }) {
  return (
    <td className="p-2 align-top">
      {valores.map((v, i) => (
        <div key={i}>{children ? children(v) : v}</div>
      ))}
    </td>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<JulgamentoDeContaPageProps>;
}) {
  const { municipio = "" } = await params;
  const esfera = await getEsferaMunicipio(municipio);
  if (!esfera) notFound();

  // sem await: a tabela mostra o próprio skeleton até os dados chegarem
  const pareceres = getPareceres(esfera.codigo).then((pareceres) =>
    pareceres.sort((a, b) => b.anoReferencia - a.anoReferencia)
  );

  return (
    <DashboardLayout className="gap-2 p-2" itensBreadcrumb={BreadcrumbMunicipio}>
      <AlertPanel type="info">
        O Tribunal de Contas emite parecer prévio, documento que contém a
        análise técnica sobre a Prestação de Contas Anual dos chefes do poder
        executivo, opinando pela aprovação ou não das contas do Prefeito
        Municipal ou do Governador. Cabe então ao poder legislativo respectivo
        julgar as contas, seguindo ou não o parecer prévio, conforme artigo 31
        da Constituição Federal.
        <br />
        São utilizadas as seguintes datas:
        <br />
        <strong>Recebimento TCE-ES</strong> - data em que o processo de
        prestação de contas foi iniciado (autuado).
        <br />
        <strong>Apreciação TCE-ES</strong> - data que o processo foi concluído
        (trânsito em julgado). Essa data está disponível apenas para processos
        concluídos a partir de 2016.
        <br />
        <strong>Julgamento</strong> - data em que as contas foram julgadas na
        câmara municipal de vereadores.
      </AlertPanel>
      <CarregarCard
        dados={pareceres}
        className="overflow-x-auto"
        altura="300px"
      >
        {(pareceres) => (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-100 font-semibold">
                <tr>
                  <th className="p-2">Ano analisado</th>
                  <th className="p-2">Prefeito(a)</th>
                  <th className="p-2">Recebimento TCE-ES</th>
                  <th className="p-2">Apreciação TCE-ES</th>
                  <th className="p-2">Parecer prévio</th>
                  <th className="p-2">Resultado parecer</th>
                  <th className="p-2">Julgamento Câmara</th>
                  <th className="p-2">Resultado julgamento</th>
                </tr>
              </thead>
              <tbody>
                {pareceres.length ? (
                  pareceres.map((p) => (
                    <tr key={`${p.anoReferencia}-${p.numeroParecerPrevio}`} className="border-b">
                      <td className="p-2 align-top">{p.anoReferencia}</td>
                      <Celula valores={p.responsaveis}>{formatNomeProprio}</Celula>
                      <Celula valores={p.dataAutuacao} />
                      <Celula valores={p.dataDeliberacaoTCE} />
                      <td className="p-2 align-top">
                        {p.numeroParecerPrevio}/{p.anoParecerPrevio}
                      </td>
                      <Celula valores={p.resultado}>{(v) => <Resultado valor={v} />}</Celula>
                      <Celula valores={p.dataJuldamento} />
                      <Celula valores={p.resultadoJulgamento}>
                        {(v) => <Resultado valor={v} />}
                      </Celula>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="p-4 text-center opacity-60" colSpan={8}>
                      Informação indisponível
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </CarregarCard>
    </DashboardLayout>
  );
}

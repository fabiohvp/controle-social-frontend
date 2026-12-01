import CarregarCard from "@/components/loading/CarregarCard";
import {
  CRITERIOS_ADICIONAIS_IEGM,
  CRITERIOS_ADICIONAIS_IEGM_ATE_2022,
  FAIXAS_RESULTADO_IEGM,
  INDICES_IEGM,
  NOTAS_IEGM,
  NotasMunicipio,
  formatarNotaIegm,
  getAnosIegmAte,
  getCorNotaIegm,
} from "@/app/fiscalizacao/[ano]/iegm/iegm";
import AlertPanel from "@/components/panel/AlertPanel";
import { Esfera, getDadosApiEsfera, getEsferaMunicipio } from "@/shared/esfera";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MunicipioPageProps } from "../../routes";

type ChaveIndice = Exclude<keyof NotasMunicipio, "idEsferaAdministrativa">;

const INDICES: { chave: ChaveIndice; rotulo: string; slug: string }[] = [
  { chave: "iEduc", rotulo: "i-Educ", slug: "educacao" },
  { chave: "iSaude", rotulo: "i-Saúde", slug: "saude" },
  { chave: "iPlanejamento", rotulo: "i-Planej", slug: "planejamento" },
  { chave: "iFiscal", rotulo: "i-Fiscal", slug: "fiscal" },
  { chave: "iAmb", rotulo: "i-Amb", slug: "ambiental" },
  { chave: "iCidade", rotulo: "i-Cidade", slug: "cidade" },
  { chave: "iGovTI", rotulo: "i-GovTI", slug: "gov-ti" },
];

async function getNotas(esfera: Esfera, ano: number) {
  for (const anoIegm of getAnosIegmAte(ano)) {
    const notas = await getDadosApiEsfera<NotasMunicipio>(esfera, anoIegm, "IEGM/GetTodosIndices");
    if (notas?.iIEGM) return { anoIegm, notas };
  }
  return null;
}

function Circulo({ nota, rotulo, tamanho }: { nota?: string; rotulo: string; tamanho: "g" | "p" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-full border border-gray-300 shadow-sm ${
        tamanho === "g" ? "h-36 w-36" : "h-24 w-24"
      }`}
      style={{ backgroundColor: getCorNotaIegm(nota) }}
    >
      <span className={tamanho === "g" ? "text-lg font-bold" : "text-sm font-semibold"}>{rotulo}</span>
      <span className={tamanho === "g" ? "text-4xl font-bold" : "text-2xl font-bold"}>
        {formatarNotaIegm(nota)}
      </span>
    </div>
  );
}

export default async function Page({ params }: { params: Promise<MunicipioPageProps> }) {
  const { ano, municipio } = await params;
  const esfera = await getEsferaMunicipio(municipio);
  if (!esfera) notFound();

  // sem await: cada bloco mostra o próprio skeleton até os dados chegarem
  const dados = getNotas(esfera, Number(ano));
  const semDados = (
    <AlertPanel className="lg:col-span-12" type="warning">
      Não há dados do IEGM de {esfera.nome} até {ano}.
    </AlertPanel>
  );

  return (
    <div className="grid gap-3 lg:grid-cols-12">
      <CarregarCard dados={dados} className="lg:col-span-7" titulo="IEGM" altura="300px">
        {(dados) => {
          if (!dados) return semDados;
          const { anoIegm, notas } = dados;
          return (
            <section aria-label="Notas do IEGM" className="flex flex-col gap-3 lg:col-span-7">
              {anoIegm !== Number(ano) && (
                <AlertPanel className="min-h-0" type="info">
                  Exibindo o IEGM de {anoIegm}, último exercício avaliado.
                </AlertPanel>
              )}
              <div className="flex flex-wrap items-center justify-center gap-6 py-2">
                <div className="flex flex-col items-center gap-3">
                  <Circulo nota={notas.iIEGM} rotulo="IEGM" tamanho="g" />
                  <div className="flex flex-wrap justify-center gap-3">
                    {INDICES.map((i) => (
                      <Circulo key={i.chave} nota={notas[i.chave]} rotulo={i.rotulo} tamanho="p" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="rounded border border-gray-200 bg-white px-3 py-2 text-xs text-gray-500">
                    {NOTAS_IEGM.map((n) => (
                      <p className="my-1" key={n.valor}>
                        <span
                          className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full align-middle font-bold text-black"
                          style={{ backgroundColor: n.cor }}
                        >
                          {n.nota}
                        </span>{" "}
                        {n.faixa}
                      </p>
                    ))}
                  </div>
                  <Link className="text-link underline" href={`/fiscalizacao/${anoIegm}/iegm/geral`} prefetch={false}>
                    Comparativo entre municípios
                  </Link>
                </div>
              </div>
            </section>
          );
        }}
      </CarregarCard>

      <CarregarCard dados={dados} className="lg:col-span-5" altura="300px">
        {(dados) => {
          if (!dados) return null;
          const { anoIegm } = dados;
          return (
            <section aria-label="Sobre o IEGM" className="flex flex-col gap-2 lg:col-span-5">
              <details className="rounded border border-gray-200 bg-white p-3" open>
                <summary className="cursor-pointer font-semibold">
                  O IEGM - Índice de Efetividade da Gestão Municipal
                </summary>
                <p className="mt-2 text-sm">
                  O Índice de Efetividade da Gestão Municipal (IEGM) é uma iniciativa do Instituto Rui Barbosa em parceria
                  com os Tribunais de Contas e tem o objetivo de oferecer um diagnóstico completo da gestão municipal do país.
                </p>
                <p className="mt-2 text-sm">
                  O IEGM permite a mensuração dos serviços públicos e da efetividade de políticas públicas, a medição da
                  qualidade dos gastos e dos investimentos realizados, elucidando se a visão e objetivos estratégicos dos
                  municípios estão sendo alcançados de forma efetiva.
                </p>
                <p className="mt-2 text-sm">
                  São listadas nesta página a nota consolidada do IEGM do município selecionado bem como as notas dos 7
                  índices temáticos que o compõem.
                </p>
              </details>
              <details className="rounded border border-gray-200 bg-white p-3">
                <summary className="cursor-pointer font-semibold">Os 7 índices temáticos</summary>
                {INDICES.map((i) => (
                  <div className="mt-2 text-sm" key={i.chave}>
                    <strong>{i.rotulo}</strong>
                    <p>{INDICES_IEGM.find((o) => o.slug === i.slug)?.descricao}</p>
                  </div>
                ))}
              </details>
              <details className="rounded border border-gray-200 bg-white p-3">
                <summary className="cursor-pointer font-semibold">Faixas de resultados</summary>
                <div className="overflow-x-auto">
                  <table className="mt-2 w-full min-w-[32rem] text-left text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="p-2">Nota</th>
                        <th className="p-2">Faixa</th>
                        <th className="p-2">Critério</th>
                      </tr>
                    </thead>
                    <tbody>
                      {FAIXAS_RESULTADO_IEGM.map((f) => (
                        <tr className="border-b align-top" key={f.nota}>
                          <td className="p-2">{f.nota}</td>
                          <td className="p-2">{f.faixa}</td>
                          <td className="p-2">{f.criterio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {anoIegm < 2023 ? (
                  <>
                    <p className="mt-2 text-sm">
                      Além dos critérios citados acima, outros dois serão observados na definição das faixas de resultados:
                    </p>
                    <ul className="list-disc pl-5 text-sm">
                      {CRITERIOS_ADICIONAIS_IEGM_ATE_2022.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="mt-2 text-sm">
                      Além dos critérios citados acima, outros sete serão observados na definição das faixas de resultados:
                    </p>
                    <ol className="list-[upper-roman] pl-6 text-sm">
                      {CRITERIOS_ADICIONAIS_IEGM.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ol>
                  </>
                )}
              </details>
            </section>
          );
        }}
      </CarregarCard>
    </div>
  );
}

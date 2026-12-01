import PrevidenciaGauge, { FaixaGauge } from "@/components/previdencia/PrevidenciaGauge";
import { FaRegHandPaper, FaRegThumbsDown, FaRegThumbsUp } from "react-icons/fa";

/** Cores do site oficial: `VermelhoPastel`, `LaranjaPastel`, `AmareloClaro`, `PadraoNivel4` */
const CORES = {
  critico: "#E68364",
  preocupante: "#F4B351",
  razoavel: "#F8DB72",
  confortavel: "#607D8B",
};

/** Relação entre ativos e inativos: Crítico até 3, Preocupante até 5, Razoável até 10, Confortável acima */
export const FAIXAS_ATIVOS_INATIVOS: FaixaGauge[] = [
  { ate: 3, cor: CORES.critico, nome: "Crítico" },
  { ate: 5, cor: CORES.preocupante, nome: "Preocupante" },
  { ate: 10, cor: CORES.razoavel, nome: "Razoável" },
  { ate: 15, cor: CORES.confortavel, nome: "Confortável" },
];

/** Tempo médio faltante para aposentadoria (anos): Crítico até 10, Razoável até 20, Confortável acima */
export const FAIXAS_TEMPO_FALTANTE: FaixaGauge[] = [
  { ate: 10, cor: CORES.critico, nome: "Crítico" },
  { ate: 20, cor: CORES.razoavel, nome: "Razoável" },
  { ate: 25, cor: CORES.confortavel, nome: "Confortável" },
];

type Props = {
  valor: number | null;
  faixas: FaixaGauge[];
  /** título acima do valor (ex.: "Comum", "Professor") */
  titulo?: string;
  /** texto abaixo do medidor (ex.: "Tempo em anos") */
  rodape?: string;
  /** exibe a legenda das faixas */
  legenda?: boolean;
};

/** Medidor com ícone (👍/✋/👎) e legenda das faixas, como os "gauges" de segurados do site oficial */
export default function GaugeSituacao({ valor, faixas, titulo, rodape, legenda = true }: Props) {
  if (valor === null || !Number.isFinite(valor)) {
    return (
      <span className="center min-h-[120px] text-gray-light text-sm">
        Informação indisponível
      </span>
    );
  }

  const indice = faixas.findIndex((faixa) => valor < faixa.ate);
  const faixa = indice === -1 ? faixas.length - 1 : indice;
  const Icone =
    faixa === 0 ? FaRegThumbsDown : faixa === faixas.length - 1 ? FaRegThumbsUp : FaRegHandPaper;
  const corTexto = faixa === 0 ? faixas[0].cor : "#3D4C57";

  return (
    <div className="flex flex-col items-center">
      {titulo && <div className="font-semibold">{titulo}</div>}
      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: corTexto }}>
        <Icone aria-hidden className="text-xl" style={{ color: faixas[faixa].cor }} />
        {faixas[faixa].nome}
      </div>
      <PrevidenciaGauge valor={valor} faixas={faixas} style={{ height: "150px" }} />
      {rodape && <span className="text-gray-dark text-sm">{rodape}</span>}
      {legenda && (
        <ul className="flex flex-wrap justify-center gap-x-3 text-sm text-gray-dark">
          {faixas.map((item) => (
            <li key={item.nome} className="flex items-center gap-1">
              <span
                aria-hidden
                className="inline-block h-3 w-3 rounded-sm"
                style={{ backgroundColor: item.cor }}
              />
              {item.nome}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

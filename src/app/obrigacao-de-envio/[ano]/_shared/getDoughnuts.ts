import { getDataAtual } from "@/shared/date";
import { COLOR } from "@/theme/colors";
import { DataLimite } from "@/types/DataLimite";
import {
  ObrigacaoEnvioDoughnutKey,
  ObrigacaoEnvioDoughnuts,
  Remessas,
} from "../types";

export function getDoughnut({
  abreviacao,
  datasLimites,
  remessas,
  titulo,
}: {
  abreviacao: ObrigacaoEnvioDoughnutKey;
  datasLimites?: DataLimite[];
  remessas: Remessas;
  titulo: string;
}): ObrigacaoEnvioDoughnuts {
  const semRemessasExigiveis = () => ({
    [abreviacao]: {
      abreviacao,
      comAtraso: [],
      data: undefined,
      naoObrigatorias: remessas,
      title: titulo,
    },
  });

  const dataAtual = getDataAtual();
  let remessasObrigatorias = remessas;

  if (!datasLimites) {
    // sem data-limite própria (ex.: PCA): exigível quando há obrigação de envio
    remessasObrigatorias = remessas.filter(
      (remessa) => remessa.envio.quantidadeObrigacaoEnvio
    );
  } else if (datasLimites.length) {
    remessasObrigatorias = remessasObrigatorias.filter((remessa) => {
      const limite = datasLimites?.find(
        (o) => o.data <= dataAtual &&
          o.idEsferaAdministrativa === remessa.idEsferaAdministrativa
      );
      return limite && remessa.envio.quantidadeObrigacaoEnvio;
    });
  }
  if (!remessasObrigatorias.length) return semRemessasExigiveis();

  const comAtraso = remessasObrigatorias.filter(
    (remessa) => remessa.envio.quantidadePendente > 0
  );
  const comAtrasoPercent = Math.floor(
    (comAtraso.length / remessasObrigatorias.length) * 100
  );
  const naoObrigatorias = remessas.filter(
    (r) => !remessasObrigatorias.some((ro) => ro.codigo === r.codigo)
  );

  // como no legado, a legenda omite a situação sem remessas
  const itens = [
    {
      cor: COLOR["chart-positivo"],
      name: "Remessas em dia",
      value: 100 - comAtrasoPercent,
      extra: { quantidade: remessasObrigatorias.length - comAtraso.length },
    },
    {
      cor: COLOR["chart-negativo"],
      name: "Remessas em atraso",
      value: comAtrasoPercent,
      extra: { quantidade: comAtraso.length },
    },
  ].filter((item) => item.value > 0);

  return {
    [abreviacao]: {
      abreviacao,
      comAtraso,
      data: {
        colors: itens.map((item) => item.cor),
        items: itens.map(({ cor, ...item }) => item),
      },
      naoObrigatorias,
      title: titulo,
    },
  };
}

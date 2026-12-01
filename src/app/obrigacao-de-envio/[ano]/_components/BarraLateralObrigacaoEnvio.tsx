"use client";
import EstadoIcon from "@/components/images/icons/header/EstadoIcon";
import SidebarItem from "@/components/sidebar/SidebarItem";
import { useParams, usePathname } from "next/navigation";
import { FaEye, FaFileUpload, FaMapMarkerAlt } from "react-icons/fa";
import { ObrigacaoEnvioGrupo, getGrupo, getPagina } from "../routes";

export default function BarraLateralObrigacaoEnvio() {
  const routeParams = useParams<{ ano: string }>();
  const pathname = usePathname();
  const grupo = getGrupo(pathname);
  const pagina = getPagina(pathname);
  const base = `/obrigacao-de-envio/${routeParams.ano}`;

  const isActive = (g: ObrigacaoEnvioGrupo, tipo: string) =>
    grupo === g && pagina === tipo;

  return (
    <>
      <SidebarItem
        icon={<FaFileUpload className="text-xl" />}
        text="Remessas"
        tooltip="Remessas"
      >
        <SidebarItem
          active={isActive("remessas", "municipios")}
          href={`${base}/remessas/municipios`}
          icon={<FaMapMarkerAlt className="text-xl" />}
          text="Municípios"
          tooltip="Municípios"
        />
        <SidebarItem
          active={isActive("remessas", "estado")}
          href={`${base}/remessas/estado`}
          icon={<EstadoIcon color="white" />}
          text="Estado"
          tooltip="Estado"
        />
      </SidebarItem>
      <SidebarItem
        icon={<FaEye className="text-xl" />}
        text="Monitoramento de deliberações"
        tooltip="Monitoramento de deliberações"
      >
        <SidebarItem
          active={isActive("monitoramento-de-deliberacoes", "municipios")}
          href={`${base}/monitoramento-de-deliberacoes/municipios/todos`}
          icon={<FaMapMarkerAlt className="text-xl" />}
          text="Municípios"
          tooltip="Municípios"
        />
        <SidebarItem
          active={isActive("monitoramento-de-deliberacoes", "estado")}
          href={`${base}/monitoramento-de-deliberacoes/estado`}
          icon={<EstadoIcon color="white" />}
          text="Estado"
          tooltip="Estado"
        />
      </SidebarItem>
    </>
  );
}

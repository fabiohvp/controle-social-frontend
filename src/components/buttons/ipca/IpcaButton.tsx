"use client";
import CloseButton from "@/components/buttons/CloseButton";
import Loading from "@/components/loading/Loading";
import useClickOutside from "@/hooks/useClickOutside";
import { useAtom } from "jotai";
import { useRef, useState, useSyncExternalStore } from "react";
import { FaCog } from "react-icons/fa";
import DropdownModal from "../../dropdowns/dropdown/DropdownModal";
import IpcaCheckbox from "./IpcaCheckbox";
import { ipcaLoading } from "./ipcaState";

const nadaParaAssinar = () => () => {};

export default function IpcaButton() {
  const [active, setActive] = useState(false);
  const [loading] = useAtom(ipcaLoading);
  let element = useRef<HTMLDivElement>(null);

  // servidor e 1º render do cliente iguais (spinner): o estado do IPCA difere
  // entre servidor e cliente e quebrava a hidratação do header
  const hidratado = useSyncExternalStore(
    nadaParaAssinar,
    () => true,
    () => false
  );

  useClickOutside({ element, toggle: setActive });

  if (!hidratado || loading) return <Loading />;

  return (
    <>
      <IpcaCheckbox className="hidden md:block" />
      <div ref={element} className="center min-w-[20px] md:hidden">
        <FaCog />
        {active && (
          <DropdownModal>
            <div className="center h-10 p-2 border-b">
              <span className="font-bold">Opções </span>
              <CloseButton onClick={() => setActive(false)} />
            </div>
            <IpcaCheckbox className="px-2 py-4 w-full" />
          </DropdownModal>
        )}
      </div>
    </>
  );
}

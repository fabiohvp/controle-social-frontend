import TceesLogo from "@/components/images/logos/TceesLogo";
import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

type Props = {
  className?: string;
};

export default function HeaderFixedButtons(props: Props) {
  return (
    <>
      <span
        className={twMerge(
          "flex items-center gap-3 text-blue-dark",
          props.className
        )}
      >
        <Link
          href="https://www.tcees.tc.br/cidades/orientacoes/"
          target="_blank"
        >
          <Image
            src="/logos/logo-cidades.png"
            alt="Logo CidadES"
            height={20}
            width={86}
          />
        </Link>

        <Link href="https://www.tcees.tc.br/" target="_blank">
          <TceesLogo />
        </Link>
      </span>
    </>
  );
}

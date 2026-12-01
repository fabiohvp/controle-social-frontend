import SearchButton from "@/components/search/SearchButton";
import SearchDialog from "@/components/search/SearchDialog";
import Image from "next/image";
import Link from "next/link";
import HeaderFixedButtons from "../../../components/layout/HeaderFixedButtons";

export default function HomeHeader() {
  return (
    <>
      <Link href="/">
        <Image
          src="/logos/painel-controle.png"
          alt="Logo Painel de Controle"
          height={55}
          width={180}
          priority
        />
      </Link>
      <div className="flex items-center gap-3">
        <SearchButton className="font-semibold text-blue-dark" />
        <HeaderFixedButtons />
      </div>
      <SearchDialog />
    </>
  );
}

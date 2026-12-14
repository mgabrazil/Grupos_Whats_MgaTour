import { GroupCard } from "@/components/group-card";
import { LuggageIcon, PlaneIcon } from "@/components/travel-icons";
import type { GrupoUnidade } from "@/types";

export function ContainerMain({ grupos }: { grupos: GrupoUnidade[] }) {
  return (
    <div className="relative">
      {/* Painel azul: faixa lateral no mobile, bloco inteiro a partir do lg. */}
      <div
        aria-hidden="true"
        className="bg-navy absolute inset-y-[2.8%] right-[10.5%] w-[262px] rounded-3xl lg:inset-0 lg:right-0 lg:w-auto"
      />

      <p className="absolute top-[6%] right-[13%] left-[57%] text-right text-[18px] leading-snug font-semibold text-white/90 sm:text-[20px] lg:inset-x-0 lg:top-[11%] lg:text-center">
        Escolha seu destino e receba as melhores ofertas
      </p>

      <PlaneIcon className="text-gold absolute top-[37%] left-[81%] h-[44px] w-[44px] translate-x-2 lg:translate-x-0 lg:top-[-5%] lg:left-[3%]" />

      <LuggageIcon className="text-gold absolute top-[97%] left-[75%] h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 lg:top-[99%] lg:left-[92%]" />

      <ul className="relative ml-[8.7%] w-[32.3%] space-y-[24%] lg:mx-auto lg:grid lg:w-fit lg:grid-cols-2 lg:space-y-0 lg:gap-x-8 lg:gap-y-6 lg:pt-[100px] lg:pb-[56px]">
        {grupos.map((grupo) => (
          <li key={grupo.id}>
            <GroupCard grupo={grupo} />
          </li>
        ))}
      </ul>
    </div>
  );
}

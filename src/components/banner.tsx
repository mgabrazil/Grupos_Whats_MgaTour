import Image from "next/image";

/** Slogan da MGA Tour, direto sobre o fundo da página. */
export function Banner() {
  return (
    <Image
      src="/images/Slogan.png"
      alt="O mundo ao seu alcance"
      width={3817}
      height={1146}
      priority
      className="h-auto w-full"
    />
  );
}

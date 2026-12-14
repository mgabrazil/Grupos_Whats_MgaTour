import Image from "next/image";
export function LogosTop() {
  return (
    <div className="flex items-center justify-center gap-16 sm:gap-32 lg:gap-46">
      <Image
        src="/images/Logo-Mga-claro.png"
        alt="MGA Tour"
        width={1200}
        height={440}
        priority
        className="h-14 w-auto sm:h-16"
      />
    </div>
  );
}

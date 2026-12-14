/**
 * Onda que fecha a faixa azul do topo. A camada dourada fica um pouco
 * abaixo da azul e aparece como um filete na borda da onda.
 */
export function Wave() {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="-mt-px block h-14 w-full sm:h-20 lg:h-28"
    >
      <path
        className="fill-gold"
        d="M0,0 H1440 V52 C1200,12 960,52 720,92 C480,132 240,132 0,76 Z"
      />
      <path
        className="fill-navy"
        d="M0,0 H1440 V40 C1200,0 960,40 720,80 C480,120 240,120 0,64 Z"
      />
    </svg>
  );
}

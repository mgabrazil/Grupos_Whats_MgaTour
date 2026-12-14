import { LogosTop } from "@/components/logotop";
import { ContainerMain } from "@/components/containermain";
import { Banner } from "@/components/banner";
import { Wave } from "@/components/wave";
import { grupos } from "@/data/grupos";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Faixa azul do topo até o slogan, fechada pela onda. */}
      <section className="bg-navy px-5 pt-6 pb-2 sm:px-8 sm:pt-8">
        <header className="mx-auto w-full max-w-md lg:max-w-6xl">
          <LogosTop />
        </header>

        <div className="mx-auto mt-8 w-full max-w-md lg:mt-10 lg:max-w-2xl">
          <Banner />
        </div>
      </section>

      <Wave />

      <main className="flex-1 px-5 pb-10 sm:px-8">
        <div className="mx-auto w-full max-w-md lg:max-w-3xl">
          <h1 className="text-foreground mt-2 text-center text-2xl leading-tight font-semibold text-balance sm:text-3xl lg:text-4xl">
            Entre no nosso grupo de WhatsApp
          </h1>

          <div className="mt-5 lg:mt-10">
            <ContainerMain grupos={grupos} />
          </div>
        </div>
      </main>
    </div>
  );
}

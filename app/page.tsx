import Hero from "@/components/Hero";
import Comparison from "@/components/Comparison";

export default function Home() {
  return (
    <main className="relative bg-black">
      
      {/* 1. HERO — sticky no fundo */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Hero />
      </div>

      {/* 🛑 ESPAÇADOR — 4 telas de scroll pro vídeo rodar inteiro */}
      <div className="pointer-events-none h-[400vh] w-full" />

            {/* 2. TRANSIÇÃO — Estilo citação premium */}
      <section className="relative z-10 flex h-screen w-full flex-col items-center justify-center bg-[#121212] px-6 text-center">
        
        {/* Efeito esfumaçado no topo */}
        <div className="pointer-events-none absolute -top-40 left-0 h-40 w-full bg-gradient-to-b from-transparent via-[#121212]/80 to-[#121212]" />
        
        {/* 🟦 Grid papel milimetrado no fundo */}
        <div 
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              "repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(180,180,180,0.15) 50px)",
              "repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(180,180,180,0.15) 50px)",
            ].join(", "),
          }} 
        />

        <div className="relative z-10">
          {/* Texto introdutório — leve */}
          <p className="text-lg font-light text-neutral-400 md:text-xl">
            Enquanto o canteiro convencional
          </p>
          <p className="text-lg font-light text-neutral-400 md:text-xl">
            ainda espera o concreto curar...
          </p>

          {/* Citação principal — bold */}
          <h2 className="relative mt-8 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Seu empreendimento já está
            <br />
            <span className="relative">
              gerando aluguel.
              {/* Rabisco sublinhado */}
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9.5C38 3.5 78 1 100 5.5C122 10 162 8 198 3"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-8 h-16 w-[1px] bg-gradient-to-b from-neutral-600 to-transparent" />
      </section>



      {/* 3. COMPARAÇÃO */}
      <Comparison />
      
    </main>
  );
}

"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    num: "01",
    title: "Engenharia & Viabilidade",
    desc: "Avaliamos seu projeto arquitetônico, compatibilizamos para o sistema pré-fabricado e travamos o escopo. Você recebe o orçamento exato e o cronograma blindado antes de qualquer movimento.",
  },
  {
    num: "02",
    title: "Produção Off-Site (Fábrica)",
    desc: "Enquanto você faz apenas a terraplenagem e fundações simples no lote, seu prédio já está nascendo em nossa fábrica sob rigoroso controle tecnológico e de qualidade. Sem desperdícios.",
  },
  {
    num: "03",
    title: "Montagem a Seco (Canteiro)",
    desc: "As carretas chegam just-in-time. Nossos guindastes e equipe enxuta içam e travam as peças com precisão milimétrica. O esqueleto do seu empreendimento sobe em questão de dias.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Anima a linha central crescendo
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );

      // Anima os passos aparecendo e acendendo
      stepsRef.current.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 70%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#050505] px-6 py-24 text-white md:px-12 lg:px-24 lg:py-40 border-t border-white/5">
      <div className="mx-auto max-w-5xl">
        
        <div className="mb-20 text-center">
          <span className="mb-4 inline-block text-xs uppercase tracking-[0.25em] text-neutral-500">
            A implantação
          </span>
          <h2 className="text-4xl font-light tracking-tight md:text-5xl">
            Como funciona na <span className="font-semibold text-white">prática?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-light text-neutral-400">
            Três etapas limpas e previsíveis. Sem surpresas, sem equipe ociosa e sem travar o seu fluxo de caixa.
          </p>
        </div>

        {/* Linha do tempo */}
        <div className="relative mx-auto mt-24">
          
          {/* Linha guia de fundo (cinza) */}
          <div className="absolute left-6 md:left-1/2 top-0 h-full w-[1px] -translate-x-1/2 bg-white/10" />
          
          {/* Linha de progresso animada (laranja) */}
          <div 
            ref={lineRef}
            className="absolute left-6 md:left-1/2 top-0 h-full w-[2px] -translate-x-1/2 origin-top bg-[#FF683D] shadow-[0_0_15px_#FF683D]" 
          />

          <div className="flex flex-col gap-16 md:gap-32">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={step.num}
                  ref={(el) => { stepsRef.current[index] = el; }}
                  className={`relative flex w-full items-center ${isEven ? "md:justify-start" : "md:justify-end"}`}
                >
                  {/* Ponto na linha */}
                  <div className="absolute left-6 md:left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#FF683D] bg-black text-sm font-bold text-[#FF683D]">
                    {step.num}
                  </div>

                  {/* Conteúdo */}
                  <div className={`ml-16 w-full md:ml-0 md:w-5/12 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                    <h3 className="mb-3 text-2xl font-medium tracking-tight text-white md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="font-light leading-relaxed text-neutral-400">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-reveal",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black px-6 py-32 text-center md:px-12 md:py-48 lg:px-24"
    >
      {/* Grid de fundo sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: [
            "repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(255,255,255,0.05) 50px)",
            "repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(255,255,255,0.05) 50px)",
          ].join(", "),
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="cta-reveal">
          {/* Label */}
          <span className="mb-6 inline-block text-xs uppercase tracking-[0.25em] text-neutral-500">
            Próximo Passo
          </span>

          {/* Título */}
          <h2 className="mb-6 text-4xl font-light leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Quer saber quanto seu terreno pode{" "}
            <span className="font-semibold text-[#FF683D]">render</span>{" "}
            com o sistema pré-fabricado?
          </h2>

          {/* Subtítulo */}
          <p className="mx-auto mb-12 max-w-2xl text-lg font-light leading-relaxed text-neutral-400">
            Solicite uma <strong className="text-white">Consultoria de Viabilidade</strong>{" "}
            gratuita. Nossa equipe analisa seu projeto, estuda o ROI e apresenta
            as melhorias antes de você gastar um centavo.
          </p>

          {/* CTA Principal */}
          <button className="group inline-flex items-center gap-3 rounded-full bg-[#FF683D] px-10 py-5 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-black">
            Consultoria de Viabilidade
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 16 16" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L10 8L6 4" />
            </svg>
          </button>

          {/* Selo de segurança */}
          <p className="mt-6 text-xs text-neutral-600">
            🔒 Sem compromisso. Sua consulta é confidencial e gratuita.
          </p>
        </div>
      </div>
    </section>
  );
}

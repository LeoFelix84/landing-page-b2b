"use client";

import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_FRAMES = 240;
const FRAME_PATH = "/frames/frame_";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const currentFrameRef = useRef(0);

  const drawFrame = useCallback((index: number) => {
    const img = imagesRef.current[index];
    const ctx = ctxRef.current;
    const canvas = canvasRef.current;
    if (!img || !ctx || !canvas) return;

    const container = canvas.parentElement;
    if (container) {
      const rect = container.getBoundingClientRect();
      if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    }

    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = canvas.width / canvas.height;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;

    if (imgAspect > canvasAspect) {
      sw = img.naturalHeight * canvasAspect;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / canvasAspect;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = canvasRef.current;
    if (!canvas) return;
    ctxRef.current = canvas.getContext("2d");

    const loadAllFrames = async () => {
      const loadPromises: Promise<void>[] = [];
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const padded = String(i).padStart(4, "0");
        img.src = `${FRAME_PATH}${padded}.jpg`;
        loadPromises.push(new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        }));
        imagesRef.current.push(img);
      }
      await Promise.all(loadPromises);
      drawFrame(0);

      const proxy = { frame: 0 };
      gsap.to(proxy, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%",
          scrub: 1.5,
          anticipatePin: 1,
          onUpdate: () => {
            const frame = Math.round(proxy.frame);
            if (frame !== currentFrameRef.current) {
              currentFrameRef.current = frame;
              drawFrame(frame);
            }
          },
        },
      });
    };

    const ctxGsap = gsap.context(() => { loadAllFrames(); }, containerRef);
    return () => { ctxGsap.revert(); imagesRef.current = []; };
  }, [drawFrame]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Canvas dos frames */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Overlay escuro com gradiente mais forte nas bordas */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/40 to-black/60" />

      {/* Conteúdo alinhado à ESQUERDA */}
      <div className="relative z-20 flex h-full flex-col justify-center px-8 md:px-16 lg:px-24">
        {/* Espaço no topo */}
        <div className="flex-1" />

        {/* Badge */}
        <span className="mb-8 inline-block w-fit rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.25em] text-white/50">
          Desde 2025
        </span>

        {/* Headline — esquerda */}
        <h1 className="max-w-4xl text-5xl font-light leading-tight tracking-tight text-white md:text-7xl lg:text-8xl">
          Estrutura Pré-fabricada{" "}
          <span className="block font-semibold text-neutral-300">
            sob medida
          </span>
        </h1>

        {/* Espaço entre headline e subtítulo */}
        <div className="mt-8" />

        {/* Subtítulo */}
        <p className="max-w-xl text-base font-light leading-relaxed text-neutral-400 md:text-lg">
          Solicite uma consultoria gratuita. Nossa equipe te aguarda para
          estudar a viabilidade do seu empreendimento e apresentar melhorias.
        </p>

        {/* Espaço antes do CTA */}
        <div className="mt-12" />

                {/* CTA */}
        <a
          href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20Consultoria%20de%20Viabilidade%20para%20meu%20empreendimento."
          target="_blank"
          rel="noopener noreferrer"
className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#FF683D] px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-black"
        >
          Quero minha Consultoria → 15 min
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 16 16" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L10 8L6 4" />
          </svg>
        </a>



        {/* Espaço no fundo */}
        <div className="flex-1" />

        {/* Scroll indicator no centro inferior */}
        <div className="flex justify-center pb-8">
          <svg className="h-6 w-6 animate-bounce text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

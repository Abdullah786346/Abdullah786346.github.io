"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineDocumentDownload, HiArrowDown } from "react-icons/hi";

function Portrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let version = 0;
    function reset() {
      version++;
      stop?.();
      stop = undefined;
    }
    function start() {
      reset();
      if (!el || motion.matches) return;
      const current = version;
      const target = el;
      import("./orbit").then(({ mountOrbit }) => {
        if (current === version) stop = mountOrbit(target);
      }).catch(() => resetIfCurrent());
      function resetIfCurrent() {
        if (current === version) reset();
      }
    }
    start();
    motion.addEventListener("change", start);
    return () => {
      motion.removeEventListener("change", start);
      reset();
    };
  }, []);
  return (
    <div className="relative aspect-square w-[min(78vw,350px)] md:w-[49%] max-w-[630px] grid place-items-center shrink-0">
      <div aria-hidden="true" className="absolute inset-[9%] rounded-full border border-cyan-200/20 shadow-[0_0_100px_#0284c733] bg-[radial-gradient(circle,#2563eb55,transparent_72%)]" />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 w-full h-full" />
      <div className="relative w-[59%] aspect-square overflow-hidden rounded-full bg-gray-950 ring-1 ring-cyan-100/60 shadow-[0_0_32px_#22d3ee33] pointer-events-none">
        <Image src="/assets/goodimage.png" alt="Muhammad Abdullah (Abdullah Sajid)" fill priority sizes="(max-width: 768px) 46vw, 370px" className="object-cover" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="min-h-screen flex items-center bg-[radial-gradient(ellipse_at_76%_44%,#0c1e40,transparent_54%)] px-6 pt-24 pb-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-5 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-cyan-300">Full-stack developer</p>
          <h1 className="my-5 font-extrabold tracking-[-0.065em] leading-[0.96] text-[clamp(3.2rem,7.8vw,7rem)]">
            Abdullah<br /><span className="text-cyan-300">Sajid.</span>
          </h1>
          <p className="mx-auto md:mx-0 max-w-md text-slate-300 leading-relaxed lg:text-lg">
            I build web apps in Rawalpindi, Pakistan. I work across the stack, from React and Next.js interfaces to Node.js APIs.
          </p>
          <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-3 text-sm font-semibold">
            <a href="#MyProjects" className="flex items-center gap-2 rounded-full bg-cyan-300 text-gray-950 px-5 py-3 hover:bg-white">View projects <HiArrowDown /></a>
            <a href="/Abdullah-best.pdf" download="Muhammad_Abdullah_CV.pdf" className="flex items-center gap-2 rounded-full border border-slate-600 px-5 py-3 hover:border-cyan-300">Download CV <HiOutlineDocumentDownload /></a>
          </div>
          <div className="mt-5 flex justify-center md:justify-start gap-4 text-slate-300 text-sm">
            <a href="https://github.com/Abdullah786346" className="flex items-center gap-2 py-3 hover:text-cyan-300"><FaGithub /> GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-abdullah-7572762b9" className="flex items-center gap-2 py-3 hover:text-cyan-300"><FaLinkedinIn /> LinkedIn</a>
          </div>
        </div>
        <Portrait />
      </div>
    </div>
  );
}

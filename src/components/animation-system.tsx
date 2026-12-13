"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export { motion };

export function ScrollMotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      lerp: 0.085,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
    });

    const updateScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", updateScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", updateScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return <>{children}</>;
}

export function WordReveal({ text }: { text: string }) {
  useEffect(() => {
    const element = document.querySelector<HTMLElement>("[data-word-reveal]");
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = element.querySelectorAll<HTMLElement>(".reveal-word");
    const context = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18, y: 15, filter: "blur(3px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top top+=40",
            end: "top top-=120",
            scrub: 0.7,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [text]);

  return (
    <h1 data-word-reveal aria-label={text}>
      {text.split(/(\s+)/).map((part, index) =>
        /^\s+$/.test(part) ? part : (
          <span className="reveal-word" aria-hidden="true" key={index}>{part}</span>
        ),
      )}
    </h1>
  );
}

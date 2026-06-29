"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type TypewriterTextProps = {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
  replay?: boolean;
};

export function TypewriterText({
  text,
  className,
  speed = 6,
  startDelay = 40,
  replay = true
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(!replay);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!replay) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio > 0.05;
        setVisible((current) => (replay ? isVisible : current || isVisible));
      },
      {
        rootMargin: "0px 0px -18% 0px",
        threshold: [0, 0.05, 0.35]
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [replay]);

  useEffect(() => {
    setDisplayed("");
    if (!visible) return;

    let index = 0;
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) window.clearInterval(intervalId);
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [text, visible, speed, startDelay]);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {displayed}
      {visible && displayed.length < text.length && <span className="typewriter-caret" aria-hidden="true" />}
    </span>
  );
}

type WordPopTextProps = {
  text: string;
  className?: string;
};

export function WordPopText({ text, className }: WordPopTextProps) {
  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.75 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.16,
            delayChildren: 0.08
          }
        }
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="word-pop"
          variants={{
            hidden: {
              opacity: 0,
              y: 42,
              scale: 0.58,
              rotateX: 24,
              filter: "blur(16px) brightness(1.7)"
            },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              filter: "blur(0px) brightness(1)"
            }
          }}
          transition={{
            type: "spring",
            stiffness: 340,
            damping: 18,
            mass: 0.82
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

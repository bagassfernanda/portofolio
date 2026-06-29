"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Character } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const lineupIndexes: Record<string, number> = {
  "code-titan": 0,
  "neon-architect": 1,
  "galaxy-engineer": 2,
  "ai-sentinel": 3,
  "digital-vanguard": 4
};

type CharacterImageFallbackProps = {
  character: Character;
  index: number;
  active?: boolean;
  className?: string;
};

export function CharacterImageFallback({
  character,
  index,
  active,
  className
}: CharacterImageFallbackProps) {
  const [useLineupFallback, setUseLineupFallback] = useState(false);
  const fallbackIndex = lineupIndexes[character.id] ?? index;

  return (
    <div className={cn("portrait-shell", active && "portrait-shell-active", className)}>
      {!useLineupFallback && character.image ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={character.id}
            className="character-asset-wrap"
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: active ? 1.04 : 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, scale: 0.96, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Image
              src={character.image}
              alt={character.name}
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 42vw, 88vw"
              className="character-asset"
              onError={() => setUseLineupFallback(true)}
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div
          aria-label={character.name}
          role="img"
          className="character-lineup-fallback"
          style={{ backgroundPosition: `${fallbackIndex * 25}% center` }}
        />
      )}
    </div>
  );
}

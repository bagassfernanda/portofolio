"use client";

import { motion } from "framer-motion";
import type { Character } from "@/data/portfolio";
import { CharacterImageFallback } from "./CharacterImageFallback";

type CharacterStageProps = {
  character: Character;
  index: number;
  active?: boolean;
  className?: string;
  framed?: boolean;
};

export function CharacterStage({
  character,
  index,
  active,
  className,
  framed
}: CharacterStageProps) {
  return (
    <motion.div
      className={framed ? "profile-character-stage" : "character-stage"}
      style={
        {
          "--panel-color": character.accentColor,
          "--card-color": character.accentColor,
          "--character-glow": character.glowColor
        } as React.CSSProperties
      }
      initial={framed ? { opacity: 0, y: 24, scale: 0.92, filter: "blur(12px)" } : false}
      animate={framed ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <CharacterImageFallback
        character={character}
        index={index}
        active={active}
        className={className}
      />
    </motion.div>
  );
}

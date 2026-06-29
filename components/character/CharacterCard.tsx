"use client";

import { motion } from "framer-motion";
import type { Character } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { CharacterStage } from "./CharacterStage";

type CharacterCardProps = {
  character: Character;
  index: number;
  active: boolean;
  onSelect: () => void;
};

export function CharacterCard({ character, index, active, onSelect }: CharacterCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      className={cn("character-card", active && "character-card-active character-card-center")}
      style={
        {
          "--card-color": character.accentColor,
          "--character-glow": character.glowColor
        } as React.CSSProperties
      }
      initial={false}
      animate={
        active
          ? { y: -10, scale: 1, opacity: 1 }
          : { y: 6, scale: 0.94, opacity: 0.76 }
      }
      whileHover={{ y: active ? -14 : -8, scale: active ? 1.03 : 0.98, rotateX: 2, rotateY: active ? 0 : -3 }}
      whileTap={{ scale: active ? 0.99 : 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 26, mass: 0.9 }}
    >
      <CharacterStage character={character} index={index} active={active} />
      <span className="mt-4 block font-display text-lg font-bold uppercase text-white">
        {character.name}
      </span>
      <span className="block text-xs uppercase tracking-[0.18em] text-slate-500">
        {character.role}
      </span>
    </motion.button>
  );
}

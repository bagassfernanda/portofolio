"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import type { Character } from "@/data/portfolio";

type CharacterDetailsProps = {
  character: Character;
};

const statLabels: Record<keyof Character["stats"], string> = {
  frontend: "Frontend",
  uiux: "UI/UX",
  creativity: "Creative",
  performance: "Performance"
};

export function CharacterDetails({ character }: CharacterDetailsProps) {
  return (
    <motion.aside
      key={character.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="active-variant-panel holo-panel p-6 lg:p-7"
      style={{ "--panel-color": character.accentColor } as React.CSSProperties}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/45">
            Active Variant
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase text-white">
            {character.name}
          </h2>
        </div>
        <Cpu className="h-8 w-8" style={{ color: character.accentColor }} />
      </div>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: character.accentColor }}>
        {character.role}
      </p>
      <p className="text-sm leading-7 text-slate-300">{character.description}</p>

      <div className="mt-6 rounded border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Combat Matrix</p>
        <div className="mt-4 space-y-3">
          {Object.entries(character.stats).map(([key, value]) => (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-400">
                <span>{statLabels[key as keyof Character["stats"]]}</span>
                <span>{value}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ background: `linear-gradient(90deg, ${character.accentColor}, #ffffff)` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {character.skills.map((skill) => (
          <div key={skill} className="rounded border border-white/10 bg-black/25 px-3 py-3 text-sm text-slate-200">
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: character.accentColor }} />
            {skill}
          </div>
        ))}
      </div>
    </motion.aside>
  );
}

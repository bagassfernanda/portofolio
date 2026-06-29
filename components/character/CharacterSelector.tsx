"use client";

import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import type { Character } from "@/data/portfolio";
import { wrapIndex } from "@/lib/utils";
import { CharacterCard } from "./CharacterCard";
import { CharacterDetails } from "./CharacterDetails";

type CharacterSelectorProps = {
  characters: Character[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  onSelect: () => void;
};

export function CharacterSelector({
  characters,
  activeIndex,
  setActiveIndex,
  onSelect
}: CharacterSelectorProps) {
  const activeCharacter = characters[activeIndex];
  const displayIndexes = [-2, -1, 0, 1, 2].map((offset) =>
    wrapIndex(activeIndex + offset, characters.length)
  );

  const prev = useCallback(
    () => setActiveIndex(wrapIndex(activeIndex - 1, characters.length)),
    [activeIndex, characters.length, setActiveIndex]
  );
  const next = useCallback(
    () => setActiveIndex(wrapIndex(activeIndex + 1, characters.length)),
    [activeIndex, characters.length, setActiveIndex]
  );
  const selectCharacter = () => {
    onSelect();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev]);

  return (
    <section className="relative min-h-screen overflow-visible px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1500px] items-center gap-8 xl:grid-cols-[minmax(0,1fr)_450px]">
        <div className="selection-command">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-5xl font-bold uppercase leading-none text-white sm:text-7xl lg:text-8xl">
                <span className="developer-shine">Developer</span> <span className="mode-gradient">Mode</span>
              </h1>
              <p className="mt-5 max-w-2xl text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 sm:text-sm">
                Pilih mode visual untuk membuka portfolio frontend Bagas.
              </p>
              <div className="name-art name-art-selector mt-5" aria-label="BAGAS SATRIA FERNANDA">
                <Image
                  src="/images/bagas-name-art.png"
                  alt=""
                  width={1040}
                  height={480}
                  className="name-art-image"
                  priority
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button aria-label="Previous character" onClick={prev} className="icon-button">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button aria-label="Next character" onClick={next} className="icon-button">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="selection-stage">
            {displayIndexes.map((index) => {
              const character = characters[index];
              const isActive = index === activeIndex;
              return (
                <CharacterCard
                  key={character.id}
                  character={character}
                  index={index}
                  active={isActive}
                  onSelect={() => setActiveIndex(index)}
                />
              );
            })}
          </div>

          <div className="relative mt-8 overflow-hidden rounded border border-white/10 bg-black/30 p-4 shadow-neon xl:hidden">
            <CharacterDetails character={activeCharacter} />
          </div>
          <button
            onClick={selectCharacter}
            className="neon-button mt-8"
            style={{ "--button-color": activeCharacter.accentColor } as React.CSSProperties}
          >
            <Sparkles className="h-5 w-5" />
            View Portfolio
          </button>
        </div>

        <div className="hidden xl:block">
          <CharacterDetails character={activeCharacter} />
        </div>
      </div>
    </section>
  );
}

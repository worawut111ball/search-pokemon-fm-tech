"use client";

import Link from "next/link";
import Image from "next/image";
import type { Pokemon } from "@/lib/types";

interface PokemonEvolutionsProps {
  evolutions: Pokemon[] | null;
  currentPokemonName?: string;
}

export function PokemonEvolutions({
  evolutions,
  currentPokemonName,
}: PokemonEvolutionsProps) {
  if (!evolutions || evolutions.length === 0) return null;

  return (
    <section>
      <h3 className="text-xs font-bold uppercase mb-3 border-b-2 border-screen-dark-green/30 pb-1">
        Evolution Chain
      </h3>

      <div className="flex flex-wrap justify-around items-center gap-4 py-2">
        {evolutions.map((evolution, index) => {
          const isCurrentPokemon =
            evolution.name.toLowerCase() === currentPokemonName?.toLowerCase();

          return (
            <div key={evolution.id} className="flex items-center gap-2">
              {/* Retro Arrow */}
              {index > 0 && (
                <div className="flex items-center justify-center mx-2">
                  <div className="flex gap-1 animate-pulse opacity-60">
                    <div className="w-2 h-2 bg-screen-dark-green" />
                    <div className="w-2 h-2 bg-screen-dark-green" />
                    <div
                      className="w-2 h-2 bg-screen-dark-green"
                      style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                    />
                  </div>
                </div>
              )}

              <Link
                href={`/pokemon/${encodeURIComponent(evolution.name.toLowerCase())}`}
                className={`
                  flex flex-col items-center p-2 rounded border-2 transition-all active:translate-y-1
                  ${
                    isCurrentPokemon
                      ? "bg-screen-dark-green text-screen-green border-screen-dark-green shadow-inner"
                      : "bg-white/10 border-screen-dark-green/30 hover:bg-white/30 hover:border-screen-dark-green"
                  }
                `}
              >
                <div className="relative w-16 h-16 mb-1 grayscale-[50%] contrast-125">
                  {evolution.image ? (
                    <Image
                      src={evolution.image}
                      alt={evolution.name}
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs">
                      ?
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {evolution.name}
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

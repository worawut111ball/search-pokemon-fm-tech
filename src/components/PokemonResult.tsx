import Image from "next/image";
import Link from "next/link";
import type { Pokemon } from "@/lib/types";
import { PokemonAttacks } from "./PokemonAttacks";
import { PokemonEvolutions } from "./PokemonEvolutions";

// Classic Type Colors (Flat & Retro)
const typeColors: Record<string, { bg: string; text: string; border: string }> =
  {
    Normal: {
      bg: "bg-gray-400",
      text: "text-black",
      border: "border-gray-600",
    },
    Fire: {
      bg: "bg-orange-500",
      text: "text-white",
      border: "border-orange-700",
    },
    Water: { bg: "bg-blue-500", text: "text-white", border: "border-blue-700" },
    Electric: {
      bg: "bg-yellow-400",
      text: "text-black",
      border: "border-yellow-600",
    },
    Grass: {
      bg: "bg-green-500",
      text: "text-white",
      border: "border-green-700",
    },
    Ice: { bg: "bg-cyan-300", text: "text-black", border: "border-cyan-500" },
    Fighting: {
      bg: "bg-red-700",
      text: "text-white",
      border: "border-red-900",
    },
    Poison: {
      bg: "bg-purple-500",
      text: "text-white",
      border: "border-purple-700",
    },
    Ground: {
      bg: "bg-amber-600",
      text: "text-black",
      border: "border-amber-800",
    },
    Flying: {
      bg: "bg-indigo-300",
      text: "text-black",
      border: "border-indigo-500",
    },
    Psychic: {
      bg: "bg-pink-500",
      text: "text-white",
      border: "border-pink-700",
    },
    Bug: { bg: "bg-lime-500", text: "text-black", border: "border-lime-700" },
    Rock: {
      bg: "bg-stone-500",
      text: "text-white",
      border: "border-stone-700",
    },
    Ghost: {
      bg: "bg-purple-800",
      text: "text-white",
      border: "border-purple-950",
    },
    Dragon: {
      bg: "bg-violet-600",
      text: "text-white",
      border: "border-violet-800",
    },
    Dark: { bg: "bg-gray-800", text: "text-white", border: "border-black" },
    Steel: {
      bg: "bg-slate-400",
      text: "text-black",
      border: "border-slate-600",
    },
    Fairy: { bg: "bg-pink-300", text: "text-black", border: "border-pink-500" },
  };

function getTypeStyle(type: string) {
  return (
    typeColors[type] || {
      bg: "bg-gray-500",
      text: "text-white",
      border: "border-gray-700",
    }
  );
}

interface PokemonResultProps {
  pokemon: Pokemon;
}

export function PokemonResult({ pokemon }: PokemonResultProps) {
  return (
    <div className="w-full font-mono text-lcd-text">
      {/* Top Info Bar */}
      <div className="flex justify-between items-center bg-screen-dark-green/10 p-2 mb-4 border-b-2 border-screen-dark-green/50">
        <span className="font-bold text-lg">No.{pokemon.number}</span>
        <span className="font-bold text-lg uppercase">{pokemon.name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {/* Pokemon Image (Pixelated look) */}
        <div className="flex-1 flex justify-center items-center bg-white/20 rounded border-2 border-screen-dark-green/20 p-4 min-h-[200px] relative">
          {/* Grid background for retro feel */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative w-40 h-40 md:w-48 md:h-48 grayscale-[20%] contrast-125 hover:grayscale-0 transition-all duration-300">
            {pokemon.image && (
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                className="object-contain drop-shadow-[4px_4px_0_rgba(0,0,0,0.2)]"
                priority
              />
            )}
          </div>
        </div>

        {/* Info Text */}
        <div className="flex-1 space-y-3 text-sm">
          <div className="flex justify-between border-b border-screen-dark-green/30 pb-1">
            <span>HT</span>
            <span className="font-bold">{pokemon.height.minimum}</span>
          </div>

          <div className="flex justify-between border-b border-screen-dark-green/30 pb-1">
            <span>WT</span>
            <span className="font-bold">{pokemon.weight.minimum}</span>
          </div>

          <div className="flex justify-between border-b border-screen-dark-green/30 pb-1">
            <span>CLASS</span>
            <span className="font-bold uppercase text-xs">
              {pokemon.classification.replace(" Pokémon", "")}
            </span>
          </div>

          <div className="pt-2">
            <div className="text-xs mb-1 opacity-70">TYPE:</div>
            <div className="flex flex-wrap gap-2">
              {pokemon.types.map((type) => {
                const style = getTypeStyle(type);
                return (
                  <span
                    key={type}
                    className={`
                      px-2 py-1 text-xs border-2 uppercase font-bold tracking-wider
                      ${style.bg} ${style.text} ${style.border}
                    `}
                  >
                    {type}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Stats (HP Bar Style) */}
      <div className="mb-6 bg-screen-dark-green/5 p-3 rounded border border-screen-dark-green/20">
        <h3 className="text-xs font-bold mb-2 uppercase tracking-widest border-b border-screen-dark-green/20 pb-1">
          Battle Stats
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <StatBar
            label="MAX HP"
            value={pokemon.maxHP}
            max={4000}
            color="bg-green-500"
          />
          <StatBar
            label="MAX CP"
            value={pokemon.maxCP}
            max={4000}
            color="bg-blue-500"
          />
        </div>

        <div className="mt-3 flex gap-4 text-xs">
          <div className="flex-1">
            <span className="block opacity-60 mb-1">WEAK:</span>
            <div className="flex flex-wrap gap-1">
              {pokemon.weaknesses.map((type) => (
                <span
                  key={type}
                  className="bg-red-500/20 text-red-900 border border-red-500/50 px-1 rounded-[2px]"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <span className="block opacity-60 mb-1">RESIST:</span>
            <div className="flex flex-wrap gap-1">
              {pokemon.resistant.map((type) => (
                <span
                  key={type}
                  className="bg-green-500/20 text-green-900 border border-green-500/50 px-1 rounded-[2px]"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PokemonAttacks attacks={pokemon.attacks} />
      <PokemonEvolutions
        evolutions={pokemon.evolutions}
        currentPokemonName={pokemon.name}
      />
    </div>
  );
}

function StatBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div>
      <div className="flex justify-between text-xs mb-0.5">
        <span>{label}</span>
        <span className="font-bold">{value}</span>
      </div>
      <div className="h-2 bg-gray-400/30 rounded-none border border-screen-dark-green/30">
        <div
          className={`h-full ${color} border-r border-black`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

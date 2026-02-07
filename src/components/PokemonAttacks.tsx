import type { PokemonAttacks as AttacksType, PokemonAttack } from "@/lib/types";

// Retro type colors
const typeColors: Record<string, string> = {
  Normal: "text-gray-700",
  Fire: "text-orange-600",
  Water: "text-blue-600",
  Electric: "text-yellow-700",
  Grass: "text-green-700",
  Ice: "text-cyan-600",
  Fighting: "text-red-800",
  Poison: "text-purple-700",
  Ground: "text-amber-700",
  Flying: "text-indigo-600",
  Psychic: "text-pink-700",
  Bug: "text-lime-700",
  Rock: "text-stone-600",
  Ghost: "text-purple-900",
  Dragon: "text-violet-800",
  Dark: "text-gray-900",
  Steel: "text-slate-600",
  Fairy: "text-pink-600",
};

interface AttackRowProps {
  attack: PokemonAttack;
}

function AttackRow({ attack }: AttackRowProps) {
  const textColor = typeColors[attack.type] || "text-gray-700";

  return (
    <div className="flex justify-between items-center py-1 border-b border-screen-dark-green/20 last:border-0 hover:bg-white/10 px-1">
      <div className="flex-1">
        <span className="font-bold block text-sm">{attack.name}</span>
        <span className={`text-[10px] uppercase ${textColor}`}>
          {attack.type}
        </span>
      </div>
      <div className="font-mono font-bold text-sm">
        {attack.damage}{" "}
        <span className="text-[10px] font-normal opacity-70">DMG</span>
      </div>
    </div>
  );
}

interface PokemonAttacksProps {
  attacks: AttacksType;
}

export function PokemonAttacks({ attacks }: PokemonAttacksProps) {
  const { fast, special } = attacks;
  const hasAttacks = fast.length > 0 || special.length > 0;

  if (!hasAttacks) return null;

  return (
    <section className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {fast.length > 0 && (
        <div className="bg-white/10 rounded border-2 border-screen-dark-green/30 p-2">
          <h4 className="text-xs font-bold uppercase mb-2 bg-screen-dark-green/20 p-1 text-center text-screen-dark-green">
            Fast Attacks
          </h4>
          <div>
            {fast.map((attack) => (
              <AttackRow key={attack.name} attack={attack} />
            ))}
          </div>
        </div>
      )}

      {special.length > 0 && (
        <div className="bg-white/10 rounded border-2 border-screen-dark-green/30 p-2">
          <h4 className="text-xs font-bold uppercase mb-2 bg-screen-dark-green/20 p-1 text-center text-screen-dark-green">
            Special Attacks
          </h4>
          <div>
            {special.map((attack) => (
              <AttackRow key={attack.name} attack={attack} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

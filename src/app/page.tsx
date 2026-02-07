"use client";

import Link from "next/link";
import React from "react";
import { SearchInput, RecentSearches } from "@/components";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-pokedex-red flex flex-col relative overflow-hidden">
      {/* Decorative Background Patterns */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#880d1e 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top Header Bar */}
      <header className="bg-pokedex-red border-b-8 border-pokedex-dark-red p-4 shadow-lg flex items-center gap-6 sticky top-0 z-20">
        <div className="w-16 h-16 rounded-full bg-blue-500 border-4 border-white shadow-[inset_0_0_20px_rgba(0,0,0,0.3)] blink-blue relative shrink-0">
          <div className="absolute top-2 left-3 w-4 h-4 bg-white/50 rounded-full blur-[2px]" />
        </div>

        <div className="flex gap-2">
          <div className="w-4 h-4 rounded-full bg-red-600 border border-red-800 shadow-inner" />
          <div className="w-4 h-4 rounded-full bg-yellow-400 border border-yellow-600 shadow-inner" />
          <div className="w-4 h-4 rounded-full bg-green-500 border border-green-700 shadow-inner" />
        </div>

        <h1 className="ml-auto text-4xl font-black text-white/20 font-mono tracking-tighter uppercase select-none hidden md:block">
          Search Pokemon | FM Tech SYSTEM v1.0
        </h1>
      </header>

      {/* Main Content Area - Full Screen Center */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative z-10 w-full max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-[5px_5px_0_rgba(136,13,30,1)] mb-4 font-mono tracking-tighter">
            POKÉDEX
          </h1>
          <p className="text-white font-mono text-sm md:text-lg bg-pokedex-dark-red/50 px-4 py-1 rounded inline-block border border-pokedex-dark-red">
            Search Pokemon | FM Tech POKEMON DATABASE
          </p>
        </div>

        <div className="w-full max-w-2xl bg-screen-dark-green p-2 rounded-lg shadow-[0_10px_20px_rgba(0,0,0,0.3)] border-b-8 border-r-8 border-black/20">
          {/* Screen Bezel */}
          <div className="bg-gray-300 rounded border-4 border-gray-400 p-6 md:p-10 relative">
            <div className="flex justify-center gap-4 mb-4 opacity-50">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              <div className="w-2 h-2 bg-red-500 rounded-full" />
            </div>

            {/* The Screen */}
            <div className="bg-screen-green border-4 border-screen-dark-green rounded shadow-inner p-6 md:p-8 relative overflow-hidden min-h-[200px] flex flex-col justify-center">
              <div className="scanlines absolute inset-0 pointer-events-none opacity-20" />
              <SearchInput className="relative z-10" />
            </div>
          </div>
        </div>

        <div className="w-full max-w-2xl mt-8">
          <RecentSearches />

          {/* Suggested Pokemon Section */}
          <div className="mt-8">
            <h3 className="text-white/50 font-mono text-xs uppercase mb-3 text-center tracking-widest border-b border-white/10 pb-2">
              Database Entries
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                "Pikachu",
                "Charizard",
                "Bulbasaur",
                "Squirtle",
                "Jigglypuff",
                "Meowth",
                "Psyduck",
                "Gengar",
                "Eevee",
                "Mewtwo",
                "Snorlax",
                "Dragonite",
              ].map((name) => (
                <a
                  key={name}
                  href={`/pokemon/${name.toLowerCase()}`}
                  className="bg-screen-dark-green/20 border-2 border-screen-dark-green/50 text-screen-green font-mono text-xs uppercase py-2 px-1 text-center hover:bg-screen-green hover:text-screen-dark-green hover:border-screen-green transition-all cursor-pointer block truncate"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-pokedex-dark-red/50 text-white/30 p-2 text-center text-xs font-mono">
        FULL SCREEN INTERFACE MODE • REACT 19 • NEXT.JS 16
      </footer>
    </main>
  );
}

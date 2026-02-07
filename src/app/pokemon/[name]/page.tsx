"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@apollo/client/react";
import { GET_POKEMON } from "@/lib/queries";
import type { PokemonQueryResult } from "@/lib/types";
import {
  SearchInput,
  PokemonResult,
  NotFound,
  LoadingSkeleton,
} from "@/components";

export default function PokemonPage() {
  const params = useParams();
  const router = useRouter();
  const pokemonName =
    typeof params.name === "string" ? decodeURIComponent(params.name) : "";

  const { data, loading, error } = useQuery<PokemonQueryResult>(GET_POKEMON, {
    variables: { name: pokemonName },
    skip: !pokemonName,
  });

  return (
    <main className="min-h-screen bg-neutral-800 flex flex-col md:flex-row overflow-hidden max-h-screen">
      {/* Sidebar (Left Pokedex Panel) */}
      <aside className="w-full md:w-80 lg:w-96 bg-pokedex-red border-b-8 md:border-b-0 md:border-r-8 border-pokedex-dark-red flex flex-col z-20 shrink-0 shadow-2xl relative">
        {/* Sidebar Header */}
        <div className="p-6 border-b-4 border-pokedex-dark-red bg-pokedex-red shadow-md">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-blue-500 border-4 border-white shadow-[inset_0_0_10px_rgba(0,0,0,0.3)] blink-blue group-hover:scale-105 transition-transform" />
            <div className="flex flex-col">
              <h1 className="font-mono text-2xl font-black text-white tracking-widest drop-shadow-md leading-none">
                POKÉDEX
              </h1>
              <span className="text-[10px] text-white/50 font-mono tracking-widest font-bold mt-1">
                FM TECH
              </span>
            </div>
          </Link>
          <div className="flex gap-2 mt-4 ml-1">
            <div className="w-3 h-3 bg-red-600 rounded-full border border-red-800 shadow-inner" />
            <div className="w-3 h-3 bg-yellow-400 rounded-full border border-yellow-600 shadow-inner" />
            <div className="w-3 h-3 bg-green-500 rounded-full border border-green-700 shadow-inner" />
          </div>
        </div>

        {/* Sidebar Search Area */}
        <div className="p-6 bg-pokedex-dark-red/10 flex-1 overflow-y-auto">
          <div className="bg-gray-300 p-4 rounded border-4 border-gray-500 shadow-inner mb-6">
            <div className="bg-screen-green border-4 border-screen-dark-green rounded p-4 relative overflow-hidden shadow-inner">
              <div className="scanlines absolute inset-0 pointer-events-none opacity-10" />
              <SearchInput initialValue={pokemonName} />
            </div>
          </div>

          {/* Quick Select List */}
          <div className="bg-black/20 rounded p-4 border border-white/10 flex-1 overflow-y-auto custom-scrollbar min-h-[150px] mt-0">
            <h3 className="text-white/50 font-mono text-[10px] uppercase mb-2 tracking-widest sticky top-0 bg-transparent backdrop-blur-sm py-1 z-10 border-b border-white/10">
              QUICK SELECT
            </h3>
            <div className="grid grid-cols-2 gap-2">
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
                "Lucario",
                "Greninja",
                "Rayquaza",
                "Garchomp",
              ].map((name) => (
                <Link
                  key={name}
                  href={`/pokemon/${name.toLowerCase()}`}
                  className="bg-screen-dark-green/20 border border-screen-dark-green/30 text-screen-green font-mono text-[10px] uppercase py-1.5 px-1 text-center hover:bg-screen-green hover:text-screen-dark-green transition-all cursor-pointer block truncate rounded-sm hover:font-bold"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-6 bg-pokedex-dark-red mt-auto">
          <div className="flex justify-between items-center">
            {/* D-Pad Controls */}
            <div className="w-24 h-24 relative group">
              <div className="absolute top-0 left-8 w-8 h-24 bg-gray-800 rounded shadow-md border-b-4 border-black" />
              <div className="absolute top-8 left-0 w-24 h-8 bg-gray-800 rounded shadow-md border-b-4 border-black" />

              {/* Up */}
              <button
                onClick={() =>
                  document
                    .querySelector(".custom-scrollbar")
                    ?.scrollBy({ top: -100, behavior: "smooth" })
                }
                className="absolute top-0 left-8 w-8 h-8 hover:bg-gray-700 active:bg-gray-600 rounded-t focus:outline-none"
                aria-label="Scroll Up"
              />
              {/* Down */}
              <button
                onClick={() =>
                  document
                    .querySelector(".custom-scrollbar")
                    ?.scrollBy({ top: 100, behavior: "smooth" })
                }
                className="absolute bottom-0 left-8 w-8 h-10 hover:bg-gray-700 active:bg-gray-600 rounded-b focus:outline-none"
                aria-label="Scroll Down"
              />
              {/* Left */}
              <button
                onClick={() => {
                  const history = JSON.parse(
                    localStorage.getItem("recentSearches") || "[]",
                  );
                  if (history.length > 0) router.push(`/pokemon/${history[0]}`);
                }}
                className="absolute top-8 left-0 h-8 w-8 hover:bg-gray-700 active:bg-gray-600 rounded-l focus:outline-none"
                aria-label="Last Search"
              />
              {/* Right (Random) */}
              <button
                onClick={() => {
                  const popular = [
                    "pikachu",
                    "charizard",
                    "mewtwo",
                    "gengar",
                    "eevee",
                    "snorlax",
                    "lucario",
                    "greninja",
                    "jigglypuff",
                    "bulbasaur",
                  ];
                  const random =
                    popular[Math.floor(Math.random() * popular.length)];
                  router.push(`/pokemon/${random}`);
                }}
                className="absolute top-8 right-0 h-8 w-8 hover:bg-gray-700 active:bg-gray-600 rounded-r focus:outline-none"
                aria-label="Random Pokemon"
              />

              <div className="absolute top-9 left-9 w-6 h-6 bg-gray-700 rounded-full pointer-events-none" />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 items-end">
              {/* B Button (Back) */}
              <div className="flex flex-col items-center gap-1">
                <Link
                  href="/"
                  className="w-12 h-12 rounded-full bg-red-900 border-2 border-red-950 shadow-[0_4px_0_#450a0a] active:shadow-none active:translate-y-1 hover:bg-red-800 flex items-center justify-center transition-all"
                >
                  <span className="font-bold text-red-950/50 text-xs">B</span>
                </Link>
                <span className="font-mono text-[10px] text-white/50 font-bold">
                  BACK
                </span>
              </div>

              {/* A Button (Search Focus / Action) */}
              <div className="flex flex-col items-center gap-1 pb-2">
                <button
                  onClick={() => document.querySelector("input")?.focus()}
                  className="w-14 h-14 rounded-full bg-blue-900 border-2 border-blue-950 shadow-[0_4px_0_#172554] active:shadow-none active:translate-y-1 hover:bg-blue-800 flex items-center justify-center transition-all"
                >
                  <span className="font-bold text-blue-950/50 text-xs">A</span>
                </button>
                <span className="font-mono text-[10px] text-white/50 font-bold">
                  SCAN
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content (Right Screen) */}
      <section className="flex-1 bg-screen-green relative flex flex-col h-[calc(100vh-theme(spacing.80))] md:h-screen overflow-hidden">
        {/* System Info Log (Right Panel) */}
        <div className="absolute top-2 right-2 md:top-4 md:right-6 z-[60] pointer-events-none">
          <div className="bg-screen-dark-green/10 backdrop-blur-sm rounded p-2 font-mono text-[9px] text-screen-dark-green/80 space-y-0.5 border border-screen-dark-green/20 shadow-sm">
            <p>
              &gt; SYS: <span className="text-red-900 font-bold">ONLINE</span>
            </p>
            <p>
              &gt; NET:{" "}
              <span className="text-red-900 font-bold">CONNECTED</span>
            </p>
            <p className="opacity-70 animate-pulse">Scanning...</p>
          </div>
        </div>

        {/* CRT Effects */}
        <div
          className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat"
          style={{ backgroundSize: "100% 2px, 3px 100%" }}
        />
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-10"
          style={{ boxShadow: "inset 0 0 100px rgba(0,0,0,0.5)" }}
        />

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 relative z-10 custom-scrollbar">
          <div className="max-w-5xl mx-auto space-y-8">
            {loading && <LoadingSkeleton />}

            {error && (
              <div className="flex items-center justify-center min-h-[50vh]">
                <div className="bg-red-500/20 text-red-900 p-8 border-4 border-red-900/50 rounded max-w-lg w-full text-center">
                  <h2 className="text-3xl font-black mb-4 font-mono">ERROR</h2>
                  <p className="font-mono text-lg">{error.message}</p>
                </div>
              </div>
            )}

            {!loading && !error && data?.pokemon && (
              <div className="bg-screen-green/80 p-6 md:p-10 rounded-xl border-4 border-screen-dark-green/20 backdrop-blur-sm shadow-xl">
                <PokemonResult pokemon={data.pokemon} />
              </div>
            )}

            {!loading && !error && !data?.pokemon && pokemonName && (
              <div className="mt-10">
                <NotFound searchTerm={pokemonName} />
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

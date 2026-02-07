"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";

interface SearchInputProps {
  initialValue?: string;
  className?: string;
}

export function SearchInput({
  initialValue = "",
  className = "",
}: SearchInputProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(initialValue);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedTerm = searchTerm.trim().toLowerCase();

      if (trimmedTerm) {
        // Save to localStorage
        try {
          const recentSearches = JSON.parse(
            localStorage.getItem("recentSearches") || "[]",
          );
          const updatedSearches = [
            trimmedTerm,
            ...recentSearches.filter((s: string) => s !== trimmedTerm),
          ].slice(0, 5);
          localStorage.setItem(
            "recentSearches",
            JSON.stringify(updatedSearches),
          );
        } catch (error) {
          console.error("Error saving to localStorage:", error);
        }

        router.push(`/pokemon/${encodeURIComponent(trimmedTerm)}`);
      }
    },
    [searchTerm, router],
  );

  return (
    <form onSubmit={handleSearch} className={`w-full ${className}`}>
      <label className="block text-screen-dark-green font-bold font-mono mb-2 text-xs uppercase tracking-wider text-left pl-1 opacity-70">
        Enter Pokemon Name:
      </label>
      <div className="flex flex-col gap-2 relative">
        <div className="relative w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="PIKACHU..."
            className="w-full bg-screen-green/50 border-2 border-screen-dark-green text-lcd-text font-mono text-lg px-2 py-3 focus:outline-none focus:border-black placeholder-screen-dark-green/40 uppercase tracking-widest shadow-inner rounded-sm"
            autoComplete="off"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-screen-dark-green hover:text-red-900 font-bold"
            >
              ×
            </button>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-gray-800 text-white font-mono text-sm font-bold px-4 py-3 rounded-sm border-b-4 border-black active:border-b-0 active:translate-y-1 transition-all uppercase hover:bg-gray-700 flex items-center justify-center gap-2 group shadow-lg"
        >
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse group-hover:bg-red-400"></span>
          INITIATE SCAN
        </button>
      </div>
    </form>
  );
}

export function RecentSearches() {
  const router = useRouter();
  const [searches, setSearches] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("recentSearches");
      if (saved) {
        setSearches(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading recent searches:", error);
    }
    setMounted(true);
  }, []);

  if (!mounted || searches.length === 0) return null;

  const handleClick = (name: string) => {
    router.push(`/pokemon/${encodeURIComponent(name)}`);
  };

  const clearHistory = () => {
    localStorage.removeItem("recentSearches");
    setSearches([]);
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-3 border-b border-white/20 pb-1">
        <span className="text-white/80 text-xs font-mono uppercase">
          Recent History
        </span>
        <button
          onClick={clearHistory}
          className="text-white/50 hover:text-white text-xs font-mono uppercase underline decoration-dotted"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {searches.map((search) => (
          <button
            key={search}
            onClick={() => handleClick(search)}
            className="px-3 py-1 bg-yellow-400 text-black border-2 border-yellow-600 rounded font-mono text-xs uppercase hover:bg-yellow-300 shadow-sm active:translate-y-px"
          >
            {search}
          </button>
        ))}
      </div>
    </div>
  );
}

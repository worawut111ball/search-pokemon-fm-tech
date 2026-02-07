import Link from "next/link";

interface NotFoundProps {
  searchTerm?: string;
}

export function NotFound({ searchTerm }: NotFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 font-mono text-center text-screen-dark-green">
      <div className="border-4 border-screen-dark-green p-4 rounded mb-6 bg-screen-dark-green/10">
        <h2 className="text-xl font-bold uppercase mb-2">Error 404</h2>
        <p className="text-sm">DATA NOT FOUND</p>
      </div>

      {searchTerm && (
        <p className="text-sm mb-4">
          ENTRY &quot;<span className="font-bold uppercase">{searchTerm}</span>
          &quot; DOES NOT EXIST.
        </p>
      )}

      <div className="text-xs opacity-70 mb-8">
        PLEASE VERIFY SPELLING OR TRY ANOTHER ENTRY.
      </div>

      <div className="w-full h-1 bg-screen-dark-green/20 mb-8" />

      <p className="text-xs mb-2">SUGGESTED ENTRIES:</p>
      <div className="flex flex-wrap justify-center gap-2">
        {["Pikachu", "Charizard", "Mewtwo"].map((name) => (
          <Link
            key={name}
            href={`/pokemon/${name.toLowerCase()}`}
            className="px-2 py-1 border border-screen-dark-green text-xs uppercase hover:bg-screen-dark-green hover:text-screen-green transition-colors"
          >
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}

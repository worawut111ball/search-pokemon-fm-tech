export function LoadingSkeleton() {
  return (
    <div className="animate-pulse font-mono space-y-4">
      <div className="bg-screen-dark-green/10 h-8 w-1/3 mb-4 rounded-none" />

      <div className="flex gap-4">
        <div className="w-40 h-40 bg-screen-dark-green/10 border-2 border-screen-dark-green/20 rounded-none" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-screen-dark-green/10 w-full" />
          <div className="h-4 bg-screen-dark-green/10 w-3/4" />
          <div className="h-4 bg-screen-dark-green/10 w-1/2" />
        </div>
      </div>

      <div className="h-32 bg-screen-dark-green/5 border border-screen-dark-green/10 rounded-none w-full" />

      <div className="flex justify-center text-xs mt-4 animate-bounce text-screen-dark-green">
        LOADING DATA...
      </div>
    </div>
  );
}

export function SearchingSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center py-20 font-mono text-screen-dark-green">
      <div className="w-16 h-16 border-4 border-screen-dark-green border-t-transparent rounded-full animate-spin mb-4" />
      <p className="animate-pulse">ACCESSING DATABASE...</p>
    </div>
  );
}

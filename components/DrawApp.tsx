"use client";

import { useQuery } from "@tanstack/react-query";
import { getDraw } from "@/lib/api";
import { DrawManager } from "./DrawManager";
import { MatchesView } from "./MatchesView";

export function DrawApp() {
  const { data: draw, isLoading, error } = useQuery({
    queryKey: ["draw"],
    queryFn: getDraw,
  });

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-[#003e7e] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-3xl">🏆</span>
          <div>
            <h1 className="text-xl font-bold tracking-wide">Champions League Draw</h1>
            <p className="text-blue-200 text-xs">2024/25 League Phase</p>
          </div>
          <div className="ml-auto">
            {!isLoading && (
              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  draw
                    ? "bg-green-500/20 text-green-200 border border-green-400/30"
                    : "bg-slate-500/20 text-slate-300 border border-slate-400/30"
                }`}
              >
                {draw ? "Draw Active" : "No Draw"}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error instanceof Error && error.message !== "Failed to fetch"
              ? `Error: ${error.message}`
              : "Cannot reach the backend — make sure it is running on port 8000."}
          </div>
        )}

        <DrawManager draw={draw ?? null} isLoading={isLoading} />

        {draw && <MatchesView />}
      </main>
    </div>
  );
}

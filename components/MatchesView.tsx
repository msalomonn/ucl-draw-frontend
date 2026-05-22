"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMatches, getTeams, MatchRole } from "@/lib/api";
import { MatchCard } from "./MatchCard";

type RoleFilter = "all" | MatchRole;

const MATCH_DAYS = [1, 2, 3, 4, 5, 6, 7, 8];
const PAGE_SIZE = 18;

export function MatchesView() {
  const [teamId, setTeamId] = useState<number | undefined>(undefined);
  const [matchDay, setMatchDay] = useState<number | undefined>(undefined);
  const [role, setRole] = useState<RoleFilter>("all");
  const [page, setPage] = useState(1);

  const resetPage = () => setPage(1);

  const { data: teams } = useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });

  const apiRole = role !== "all" ? role : undefined;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["matches", { teamId, matchDay, role: apiRole, page }],
    queryFn: () => getMatches({ teamId, matchDay, role: apiRole, page, limit: PAGE_SIZE }),
    placeholderData: (prev) => prev,
  });

  const visibleMatches = data?.matches ?? [];

  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages ?? 1;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-600 mb-3 uppercase tracking-wide">Filters</h2>
        <div className="flex flex-wrap gap-3">
          {/* Team */}
          <div className="flex flex-col gap-1 min-w-[180px]">
            <label className="text-xs text-slate-500 font-medium">Team</label>
            <select
              value={teamId ?? ""}
              onChange={(e) => {
                setTeamId(e.target.value ? Number(e.target.value) : undefined);
                setRole("all");
                resetPage();
              }}
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All teams</option>
              {teams?.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Match Day */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500 font-medium">Matchday</label>
            <div className="flex gap-1">
              <button
                onClick={() => { setMatchDay(undefined); resetPage(); }}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  !matchDay
                    ? "bg-[#003e7e] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All
              </button>
              {MATCH_DAYS.map((d) => (
                <button
                  key={d}
                  onClick={() => { setMatchDay(d); resetPage(); }}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    matchDay === d
                      ? "bg-[#003e7e] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Home / Away — only makes sense with a team selected */}
          {teamId && (
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500 font-medium">Role</label>
              <div className="flex gap-1">
                {(["all", "home", "away"] as RoleFilter[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                      role === r
                        ? "bg-[#c8a84b] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Active filter summary */}
        {(teamId || matchDay) && (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <span>Showing:</span>
            {teamId && (
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
                {teams?.find((t) => t.id === teamId)?.name ?? `Team ${teamId}`}
              </span>
            )}
            {matchDay && (
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                Matchday {matchDay}
              </span>
            )}
            {role !== "all" && teamId && (
              <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100 capitalize">
                {role}
              </span>
            )}
            <button
              onClick={() => { setTeamId(undefined); setMatchDay(undefined); setRole("all"); resetPage(); }}
              className="ml-1 text-slate-400 hover:text-slate-600"
            >
              ✕ Clear
            </button>
          </div>
        )}
      </div>

      {/* Matches grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-slate-500">
            {isLoading
              ? "Loading…"
              : `${pagination?.total ?? 0} match${pagination?.total !== 1 ? "es" : ""}${visibleMatches.length !== (data?.matches.length ?? 0) ? ` (${visibleMatches.length} shown)` : ""}`}
          </p>
        </div>

        {isError && (
          <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm">
            Failed to load matches.
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg border border-slate-100 p-3 animate-pulse h-20" />
            ))}
          </div>
        )}

        {!isLoading && visibleMatches.length === 0 && (
          <div className="text-center py-16 text-slate-400 text-sm">
            No matches found for the selected filters.
          </div>
        )}

        {!isLoading && visibleMatches.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleMatches.map((match) => (
              <MatchCard key={match.id} match={match} highlightTeamId={teamId} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
            >
              ← Prev
            </button>
            <span className="text-sm text-slate-600">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

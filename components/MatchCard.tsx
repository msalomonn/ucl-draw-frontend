import { Match } from "@/lib/api";
import { TeamCrest } from "./TeamCrest";

interface Props {
  match: Match;
  highlightTeamId?: number;
}

export function MatchCard({ match, highlightTeamId }: Props) {
  const homeHighlighted = highlightTeamId === match.homeTeam.id;
  const awayHighlighted = highlightTeamId === match.awayTeam.id;

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Matchday {match.matchDay}
        </span>
        <span className="text-[10px] text-slate-300">#{match.id}</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Home */}
        <div className={`flex-1 flex items-center justify-end gap-2 min-w-0 ${homeHighlighted ? "text-[#003e7e]" : ""}`}>
          <div className="text-right min-w-0">
            <p className={`text-sm leading-tight truncate ${homeHighlighted ? "font-bold" : "font-semibold"}`}>
              {match.homeTeam.name}
            </p>
            <p className="text-[11px] text-slate-400 truncate">{match.homeTeam.country.name}</p>
          </div>
          <TeamCrest team={match.homeTeam} size={30} />
        </div>

        {/* VS */}
        <div className="flex flex-col items-center flex-shrink-0 w-8">
          <span className="text-[10px] font-bold text-[#c8a84b]">H</span>
          <span className="text-xs font-bold text-slate-500">vs</span>
          <span className="text-[10px] font-bold text-slate-400">A</span>
        </div>

        {/* Away */}
        <div className={`flex-1 flex items-center gap-2 min-w-0 ${awayHighlighted ? "text-[#003e7e]" : ""}`}>
          <TeamCrest team={match.awayTeam} size={30} />
          <div className="text-left min-w-0">
            <p className={`text-sm leading-tight truncate ${awayHighlighted ? "font-bold" : "font-semibold"}`}>
              {match.awayTeam.name}
            </p>
            <p className="text-[11px] text-slate-400 truncate">{match.awayTeam.country.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

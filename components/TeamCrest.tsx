import { Team } from "@/lib/api";

const COLORS = [
  "#003e7e", // UCL blue
  "#c41e3a", // Red
  "#1b5e20", // Green
  "#c8a84b", // UCL gold
  "#4a148c", // Purple
  "#e65100", // Orange
  "#006064", // Teal
  "#1a237e", // Indigo
  "#880e4f", // Maroon
  "#263238", // Dark slate
  "#4e342e", // Brown
  "#37474f", // Blue grey
];

function initials(name: string): string {
  const words = name.split(/[\s\-\/]+/);
  const letters = words.map((w) => w[0]).filter(Boolean);
  if (letters.length >= 2) return (letters[0] + letters[1]).toUpperCase();
  return name.replace(/[^a-zA-Z]/g, "").slice(0, 2).toUpperCase();
}

interface Props {
  team: Team;
  size?: number;
}

export function TeamCrest({ team, size = 32 }: Props) {
  const bg = COLORS[(team.id - 1) % COLORS.length];
  const fontSize = Math.round(size * 0.35);

  return (
    <div
      title={team.name}
      style={{ width: size, height: size, backgroundColor: bg, fontSize }}
      className="rounded-full flex items-center justify-center flex-shrink-0 select-none"
    >
      <span className="text-white font-bold leading-none tracking-tight">
        {initials(team.name)}
      </span>
    </div>
  );
}

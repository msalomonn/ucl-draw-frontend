const BASE = "/api";

export interface Country {
  id: number;
  name: string;
}

export interface Team {
  id: number;
  name: string;
  country: Country;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  matchDay: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface MatchesResponse {
  matches: Match[];
  pagination: Pagination;
}

export interface DrawInfo {
  id: number;
  createdAt: string;
}

export type MatchRole = "home" | "away";

export interface MatchesParams {
  teamId?: number;
  matchDay?: number;
  role?: MatchRole;
  page?: number;
  limit?: number;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    let message = text;
    try {
      message = JSON.parse(text).message ?? text;
    } catch {}
    throw new Error(message || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getTeams(): Promise<Team[]> {
  const res = await fetch(`${BASE}/teams`);
  return handleResponse<Team[]>(res);
}

export async function getMatches(params: MatchesParams = {}): Promise<MatchesResponse> {
  const url = new URL(`${BASE}/matches`, window.location.origin);
  if (params.teamId !== undefined) url.searchParams.set("teamId", String(params.teamId));
  if (params.matchDay !== undefined) url.searchParams.set("matchDay", String(params.matchDay));
  if (params.role !== undefined) url.searchParams.set("role", params.role);
  if (params.page !== undefined) url.searchParams.set("page", String(params.page));
  if (params.limit !== undefined) url.searchParams.set("limit", String(params.limit));
  const res = await fetch(url.toString());
  return handleResponse<MatchesResponse>(res);
}

export async function getDraw(): Promise<DrawInfo | null> {
  const res = await fetch(`${BASE}/draw`);
  if (res.status === 404) return null;
  return handleResponse<DrawInfo>(res);
}

export async function createDraw(): Promise<void> {
  const res = await fetch(`${BASE}/draw`, { method: "POST" });
  await handleResponse<void>(res);
}

export async function deleteDraw(): Promise<void> {
  const res = await fetch(`${BASE}/draw`, { method: "DELETE" });
  await handleResponse<void>(res);
}

"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDraw, deleteDraw, DrawInfo } from "@/lib/api";

interface Props {
  draw: DrawInfo | null;
  isLoading: boolean;
}

export function DrawManager({ draw, isLoading }: Props) {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["draw"] });
    queryClient.invalidateQueries({ queryKey: ["matches"] });
  };

  const create = useMutation({
    mutationFn: createDraw,
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: deleteDraw,
    onSuccess: invalidate,
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-3 text-slate-500">
        <span className="animate-spin text-xl">⚙️</span>
        <span className="text-sm">Loading draw status…</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          {draw ? (
            <>
              <p className="text-sm font-semibold text-slate-700">
                Draw #{draw.id}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Created {new Date(draw.createdAt).toLocaleString()}
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-slate-700">No draw exists</p>
              <p className="text-xs text-slate-400 mt-0.5">
                Generate a new draw to see the 144 matches
              </p>
            </>
          )}
        </div>

        <div className="flex gap-2">
          {!draw && (
            <button
              onClick={() => create.mutate()}
              disabled={create.isPending}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#003e7e] text-white hover:bg-blue-900 disabled:opacity-50 transition-colors"
            >
              {create.isPending ? "Generating…" : "Generate Draw"}
            </button>
          )}

          {draw && (
            <button
              onClick={() => {
                if (confirm("Delete current draw and all matches?")) {
                  remove.mutate();
                }
              }}
              disabled={remove.isPending}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              {remove.isPending ? "Deleting…" : "Reset Draw"}
            </button>
          )}
        </div>
      </div>

      {(create.error || remove.error) && (
        <p className="mt-3 text-xs text-red-600 bg-red-50 rounded px-3 py-2">
          {(create.error || remove.error)?.message}
        </p>
      )}
    </div>
  );
}

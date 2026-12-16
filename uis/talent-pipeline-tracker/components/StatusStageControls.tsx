"use client";

import { useState } from "react";
import { STAGE_LABELS, STATUS_LABELS } from "@/lib/labels";
import { errorMessage, patchCandidate } from "@/services/tracker";
import type { Candidate, CandidatePatch } from "@/types/candidate";
import { ErrorMessage, SuccessMessage } from "./Feedback";

interface Props {
  candidate: Candidate;
  onUpdated: (candidate: Candidate) => void;
}

// Cambiar estado o etapa = una sola interacción: elegir en el select dispara el PATCH
export default function StatusStageControls({ candidate, onUpdated }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function save(patch: CandidatePatch, message: string) {
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const updated = await patchCandidate(candidate.id, patch);
      onUpdated(updated); // la vista se actualiza con lo que devolvió la API, sin recargar
      setSuccess(message);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Avance en el proceso</h2>
      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-slate-600">Estado</span>
          <select
            value={candidate.status}
            disabled={saving}
            onChange={(e) =>
              save(
                { status: e.target.value as Candidate["status"] },
                `Estado actualizado a "${STATUS_LABELS[e.target.value as Candidate["status"]]}".`,
              )
            }
            className="rounded-md border border-slate-300 px-3 py-2"
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-slate-600">Etapa</span>
          <select
            value={candidate.stage}
            disabled={saving}
            onChange={(e) =>
              save(
                { stage: e.target.value as Candidate["stage"] },
                `Etapa actualizada a "${STAGE_LABELS[e.target.value as Candidate["stage"]]}".`,
              )
            }
            className="rounded-md border border-slate-300 px-3 py-2"
          >
            {Object.entries(STAGE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      </div>

      {saving && <p className="text-sm text-slate-500">Guardando…</p>}
      {success && <SuccessMessage message={success} />}
      {error && <ErrorMessage message={error} />}
    </section>
  );
}

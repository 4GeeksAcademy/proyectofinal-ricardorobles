"use client";

import Link from "next/link";
import { useCandidate } from "@/hooks/useCandidate";
import { formatDate } from "@/lib/labels";
import { ErrorMessage, Loading } from "./Feedback";
import NotesSection from "./NotesSection";
import { StageBadge, StatusBadge } from "./StatusBadge";
import StatusStageControls from "./StatusStageControls";

export default function CandidateDetail({ id }: { id: string }) {
  const { candidate, setCandidate, loading, error } = useCandidate(id);

  if (loading) return <Loading text="Cargando candidatura…" />;
  if (error || !candidate) return <ErrorMessage message={error ?? "No se encontró la candidatura."} />;

  const link = (url: string | null, text: string) =>
    url ? (
      <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
        {text}
      </a>
    ) : (
      "—"
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{candidate.full_name}</h1>
          <p className="text-slate-600">{candidate.position}</p>
          <div className="mt-2 flex gap-2">
            <StatusBadge status={candidate.status} />
            <StageBadge stage={candidate.stage} />
          </div>
        </div>
        <Link
          href={`/candidates/${candidate.id}/edit`}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
        >
          Editar datos
        </Link>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="mb-3 font-semibold">Datos de la candidatura</h2>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <Field label="Nombre completo" value={candidate.full_name} />
          <Field label="Email" value={candidate.email} />
          <Field label="Teléfono" value={candidate.phone} />
          <Field label="Puesto" value={candidate.position} />
          <Field label="LinkedIn" value={link(candidate.linkedin_url, "Ver perfil")} />
          <Field label="CV" value={link(candidate.cv_url, "Ver CV")} />
          <Field label="Años de experiencia" value={candidate.experience_years} />
          <Field label="Fecha de aplicación" value={formatDate(candidate.applied_at)} />
        </dl>
      </section>

      {/* setCandidate se pasa un solo nivel: no hay prop drilling */}
      <StatusStageControls candidate={candidate} onUpdated={setCandidate} />
      <NotesSection candidateId={candidate.id} />
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

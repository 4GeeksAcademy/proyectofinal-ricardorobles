"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCandidates } from "@/hooks/useCandidates";
import { formatDate } from "@/lib/labels";
import { ErrorMessage, Loading } from "./Feedback";
import { StageBadge, StatusBadge } from "./StatusBadge";

// Lee los filtros directamente de la URL: no necesita recibirlos por props
export default function CandidateList() {
  const searchParams = useSearchParams();
  const { candidates, loading, error } = useCandidates({
    status: searchParams.get("status") ?? "",
    stage: searchParams.get("stage") ?? "",
    search: searchParams.get("search") ?? "",
  });

  if (loading) return <Loading text="Cargando candidaturas…" />;
  if (error) return <ErrorMessage message={error} />;
  if (candidates.length === 0) {
    return <p className="py-6 text-sm text-slate-500">No hay candidaturas con estos filtros.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <p className="border-b border-slate-200 px-4 py-2 text-sm text-slate-500">
        {candidates.length} candidatura{candidates.length === 1 ? "" : "s"}
      </p>
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-2 font-medium">Nombre</th>
            <th className="px-4 py-2 font-medium">Puesto</th>
            <th className="px-4 py-2 font-medium">Estado</th>
            <th className="px-4 py-2 font-medium">Etapa</th>
            <th className="px-4 py-2 font-medium">Aplicó</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-2">
                <Link href={`/candidates/${c.id}`} className="font-medium text-blue-700 hover:underline">
                  {c.full_name}
                </Link>
                <span className="block text-xs text-slate-500">{c.email}</span>
              </td>
              <td className="px-4 py-2">{c.position}</td>
              <td className="px-4 py-2"><StatusBadge status={c.status} /></td>
              <td className="px-4 py-2"><StageBadge stage={c.stage} /></td>
              <td className="px-4 py-2 text-slate-500">{formatDate(c.applied_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

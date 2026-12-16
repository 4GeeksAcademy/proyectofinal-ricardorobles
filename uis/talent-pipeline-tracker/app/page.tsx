import { Suspense } from "react";
import CandidateFilters from "@/components/CandidateFilters";
import CandidateList from "@/components/CandidateList";
import { Loading } from "@/components/Feedback";

// Listado de candidaturas ("/")
export default function CandidatesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Candidaturas</h1>
        <p className="text-sm text-slate-600">Asistente de Dirección · Sede Zaragoza</p>
      </div>
      {/* useSearchParams necesita un límite de Suspense en el App Router */}
      <Suspense fallback={<Loading />}>
        <CandidateFilters />
        <CandidateList />
      </Suspense>
    </div>
  );
}

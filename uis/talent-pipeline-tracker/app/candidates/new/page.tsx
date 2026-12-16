"use client";

import Link from "next/link";
import CandidateForm from "@/components/CandidateForm";
import { createCandidate } from "@/services/tracker";

// Alta de candidaturas que llegan por otras vías ("/candidates/new") con POST
export default function NewCandidatePage() {
  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        ← Volver al listado
      </Link>
      <h1 className="text-2xl font-semibold">Registrar candidatura</h1>
      <CandidateForm
        submitLabel="Registrar candidatura"
        successText="Candidatura registrada correctamente."
        onSubmit={createCandidate}
      />
    </div>
  );
}

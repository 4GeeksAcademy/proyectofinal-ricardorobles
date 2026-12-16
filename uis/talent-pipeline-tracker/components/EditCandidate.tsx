"use client";

import Link from "next/link";
import { useCandidate } from "@/hooks/useCandidate";
import { updateCandidate } from "@/services/tracker";
import CandidateForm from "./CandidateForm";
import { ErrorMessage, Loading } from "./Feedback";

// Carga la candidatura y la entrega al formulario para editarla con PUT
export default function EditCandidate({ id }: { id: string }) {
  const { candidate, loading, error } = useCandidate(id);

  return (
    <div className="space-y-4">
      <Link href={`/candidates/${id}`} className="text-sm text-blue-700 hover:underline">
        ← Volver a la ficha
      </Link>
      <h1 className="text-2xl font-semibold">Editar candidatura</h1>

      {loading && <Loading text="Cargando datos…" />}
      {error && <ErrorMessage message={error} />}
      {candidate && (
        <CandidateForm
          initial={candidate}
          submitLabel="Guardar cambios"
          successText="Datos actualizados correctamente."
          onSubmit={(input) => updateCandidate(id, input)}
        />
      )}
    </div>
  );
}

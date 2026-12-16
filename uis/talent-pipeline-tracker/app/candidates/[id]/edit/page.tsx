import { Suspense } from "react";
import EditCandidate from "@/components/EditCandidate";
import { Loading } from "@/components/Feedback";

// Editar datos de una candidatura ("/candidates/[id]/edit")
export default function EditCandidatePage({ params }: PageProps<"/candidates/[id]/edit">) {
  return (
    <Suspense fallback={<Loading text="Cargando datos…" />}>
      <Edit params={params} />
    </Suspense>
  );
}

async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditCandidate id={id} />;
}

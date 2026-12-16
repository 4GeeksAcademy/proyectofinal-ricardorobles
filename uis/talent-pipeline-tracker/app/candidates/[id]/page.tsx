import Link from "next/link";
import { Suspense } from "react";
import CandidateDetail from "@/components/CandidateDetail";
import { Loading } from "@/components/Feedback";

// Detalle de una candidatura ("/candidates/[id]"): ruta dinámica del App Router.
// En Next 16, params es una promesa: se resuelve dentro de un límite de Suspense.
export default function CandidateDetailPage({ params }: PageProps<"/candidates/[id]">) {
  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        ← Volver al listado
      </Link>
      <Suspense fallback={<Loading text="Cargando candidatura…" />}>
        <Detail params={params} />
      </Suspense>
    </div>
  );
}

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CandidateDetail id={id} />;
}

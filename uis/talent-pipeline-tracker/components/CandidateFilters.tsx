"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { STAGE_LABELS, STATUS_LABELS } from "@/lib/labels";

// Los filtros viven en la URL (?status=…&stage=…&search=…):
// se pueden compartir, sobreviven a una recarga y no hace falta pasarlos por props
export default function CandidateFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const query = params.toString();
    // replace cambia la URL sin recargar la página ni llenar el historial
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  // Búsqueda con "debounce": espera 400 ms a que la persona deje de escribir
  useEffect(() => {
    const current = searchParams.get("search") ?? "";
    if (search.trim() === current) return;
    const timer = setTimeout(() => updateParam("search", search.trim()), 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo debe reaccionar al texto escrito
  }, [search]);

  function clearFilters() {
    setSearch("");
    router.replace(pathname, { scroll: false });
  }

  const hasFilters = searchParams.toString() !== "";

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <label className="flex min-w-56 flex-1 flex-col gap-1 text-sm">
        <span className="text-slate-600">Buscar por nombre o email</span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ej: lucia@correo.com"
          className="rounded-md border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="text-slate-600">Estado</span>
        <select
          value={searchParams.get("status") ?? ""}
          onChange={(e) => updateParam("status", e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2"
        >
          <option value="">Todos</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="text-slate-600">Etapa</span>
        <select
          value={searchParams.get("stage") ?? ""}
          onChange={(e) => updateParam("stage", e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2"
        >
          <option value="">Todas</option>
          {Object.entries(STAGE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>

      {hasFilters && (
        <button onClick={clearFilters} className="px-2 py-2 text-sm text-blue-700 hover:underline">
          Limpiar filtros
        </button>
      )}
    </div>
  );
}

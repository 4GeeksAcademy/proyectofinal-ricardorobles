"use client";

import { useEffect, useState } from "react";
import { errorMessage, getCandidates } from "@/services/tracker";
import type { Candidate, CandidateFilters } from "@/types/candidate";

// Listado de candidaturas: se vuelve a pedir cada vez que cambia un filtro de la URL
export function useCandidates({ status, stage, search }: CandidateFilters) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Si el filtro cambia antes de que llegue la respuesta, ignoramos la respuesta vieja
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCandidates({ status, stage, search });
        if (!ignore) setCandidates(data);
      } catch (err) {
        if (!ignore) setError(errorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [status, stage, search]);

  return { candidates, loading, error };
}

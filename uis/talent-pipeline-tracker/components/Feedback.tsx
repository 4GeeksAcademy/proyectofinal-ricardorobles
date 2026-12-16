// Mensajes reutilizables para los tres estados de cada operación: cargando, éxito y error

export function Loading({ text = "Cargando…" }: { text?: string }) {
  return <p className="py-6 text-sm text-slate-500" role="status">{text}</p>;
}

export function ErrorMessage({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
      {message}
    </p>
  );
}

export function SuccessMessage({ message }: { message: string }) {
  return (
    <p role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700">
      {message}
    </p>
  );
}

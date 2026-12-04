"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#E9DFD6] px-5 text-center text-[#0F0F0F]">
      <p className="eyebrow">Error</p>
      <h1 className="display-m mt-2">Algo salió mal</h1>
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          Reintentar
        </button>
        <Link href="/" className="btn-secondary">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}

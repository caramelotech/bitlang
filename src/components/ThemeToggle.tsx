"use client";

import { THEME_KEY } from "@/lib/site";

const icon = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function toggle() {
  const root = document.documentElement;
  const current = root.dataset.tema ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
  const next = current === "escuro" ? "claro" : "escuro";
  root.dataset.tema = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Armazenamento bloqueado: o tema vale só até recarregar
  }
}

/** Alterna claro e escuro. O CSS decide o ícone e o nome, então o HTML estático serve para os dois temas. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggle}
      className="hover:bg-surface inline-flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150"
    >
      <span className="dark:hidden">
        <span className="sr-only">Usar tema escuro</span>
        <svg {...icon}>
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        </svg>
      </span>
      <span className="hidden dark:block">
        <span className="sr-only">Usar tema claro</span>
        <svg {...icon}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
    </button>
  );
}

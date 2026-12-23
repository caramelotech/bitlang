"use client";

import { useEffect, useRef, useState } from "react";

/** Tabela dos Bits. Só entra na ordem do Tab quando não cabe na tela, para rolar pelo teclado (o Safari não faz isso sozinho). */
export function ScrollTable({ children }: { children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const box = ref.current;
    if (!box?.firstElementChild) return;
    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth));
    observer.observe(box);
    observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="table-scroll"
      {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": "Tabela com rolagem lateral" } : {})}
    >
      <table>{children}</table>
    </div>
  );
}

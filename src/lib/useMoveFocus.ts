import { useCallback, useEffect, useRef } from "react";

/**
 * Quando `step` muda, leva o foco ao elemento que recebeu o ref (use tabIndex={-1}).
 * Sem isso, o foco volta ao início da página quando o botão clicado some.
 */
export function useMoveFocus(step: string | number) {
  const target = useRef<HTMLElement | null>(null);
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    target.current?.focus();
  }, [step]);
  return useCallback((el: HTMLElement | null) => {
    target.current = el;
  }, []);
}

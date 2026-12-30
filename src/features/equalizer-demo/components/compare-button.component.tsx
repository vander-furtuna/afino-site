import type { KeyboardEvent } from "react";

import { Button } from "@/shared/components/ui/button";

/** Enquanto está pressionado, com o mouse, o toque ou o teclado, toca o som original no mesmo volume. */
export function CompareButton({ disabled, onCompare }: { disabled: boolean; onCompare: (comparing: boolean) => void }) {
  const stop = () => onCompare(false);
  const onKey = (comparing: boolean) => (event: KeyboardEvent) => {
    if (event.key === " " || event.key === "Enter") onCompare(comparing);
  };

  return (
    <Button
      disabled={disabled}
      className="touch-none select-none"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        onCompare(true);
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={onKey(true)}
      onKeyUp={onKey(false)}
      onBlur={stop}
    >
      Segure para comparar
    </Button>
  );
}

import { useRef } from "react";

export default function useMapDrag(movePage) {
  const gesture = useRef(null);
  return {
    onPointerDown(event) {
      if (!event.isPrimary || event.button !== 0 || event.target.closest("a, button, input, select")) return;
      gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    },
    onPointerMove(event) {
      const start = gesture.current;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.classList.add("is-dragging");
        const limit = event.currentTarget.clientWidth * .045;
        event.currentTarget.style.setProperty("--atlas-drag-x", `${Math.max(-limit, Math.min(limit, dx * .3))}px`);
      }
    },
    onPointerUp(event) {
      const start = gesture.current;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) movePage(dx < 0 ? 1 : -1);
      gesture.current = null;
      event.currentTarget.classList.remove("is-dragging");
      event.currentTarget.style.removeProperty("--atlas-drag-x");
    },
    onPointerCancel(event) {
      gesture.current = null;
      event.currentTarget.classList.remove("is-dragging");
      event.currentTarget.style.removeProperty("--atlas-drag-x");
    },
    onPointerLeave(event) {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) gesture.current = null;
    },
  };
}

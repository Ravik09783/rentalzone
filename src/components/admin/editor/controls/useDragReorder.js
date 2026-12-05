"use client";

import { useRef, useState } from "react";

// Pointer-based drag to reorder a vertical list. No dependencies: the handle
// captures the pointer, and the drop position is worked out from the items'
// bounding boxes.
//
//   const drag = useDragReorder({ count: items.length, onMove });
//   <li ref={drag.setItemRef(i)} …>
//     <button {...drag.handleProps(i)}>⋮⋮</button>
//   drag.from (index being dragged) · drag.to (insertion index, 0..count)
export function useDragReorder({ count, onMove }) {
  const [state, setState] = useState(null);
  const itemsRef = useRef([]);

  const setItemRef = (i) => (el) => {
    itemsRef.current[i] = el;
  };

  const insertionIndex = (y) => {
    for (let j = 0; j < count; j++) {
      const el = itemsRef.current[j];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (y < rect.top + rect.height / 2) return j;
    }
    return count;
  };

  const handleProps = (i) => ({
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      setState({ from: i, to: i });
    },
    onPointerMove: (e) => {
      if (!state) return;
      const edge = 72;
      if (e.clientY < edge) window.scrollBy(0, -14);
      else if (e.clientY > window.innerHeight - edge) window.scrollBy(0, 14);
      const to = insertionIndex(e.clientY);
      if (to !== state.to) setState({ from: state.from, to });
    },
    onPointerUp: (e) => {
      if (!state) return;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      const { from, to } = state;
      setState(null);
      const target = to > from ? to - 1 : to;
      if (target !== from) onMove(from, target);
    },
    onPointerCancel: () => setState(null),
    style: { touchAction: "none" },
  });

  const active = state !== null;
  // No indicator when dropping here would change nothing.
  const showIndicator = active && state.to !== state.from && state.to !== state.from + 1;

  return {
    active,
    from: active ? state.from : null,
    to: showIndicator ? state.to : null,
    setItemRef,
    handleProps,
  };
}

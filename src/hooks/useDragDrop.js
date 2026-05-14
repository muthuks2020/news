import { useRef } from 'react';

export function useDragDrop(onAddField, onReorder) {
  const dragIndexRef = useRef(null);

  function onLibraryDragStart(e, field) {
    e.dataTransfer.setData('application/arb-field', JSON.stringify(field));
    e.dataTransfer.effectAllowed = 'copy';
  }

  function onCanvasDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }

  function onCanvasDrop(e) {
    e.preventDefault();
    const raw = e.dataTransfer.getData('application/arb-field');
    if (raw) {
      try { onAddField(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }

  function onChipDragStart(e, idx) {
    dragIndexRef.current = idx;
    e.dataTransfer.effectAllowed = 'move';
  }

  function onChipDragOver(e, idx) {
    e.preventDefault();
    if (dragIndexRef.current !== null && dragIndexRef.current !== idx) {
      e.dataTransfer.dropEffect = 'move';
    }
  }

  function onChipDrop(e, idx) {
    e.preventDefault();
    if (dragIndexRef.current !== null && dragIndexRef.current !== idx) {
      onReorder(dragIndexRef.current, idx);
    }
    dragIndexRef.current = null;
  }

  return { onLibraryDragStart, onCanvasDragOver, onCanvasDrop, onChipDragStart, onChipDragOver, onChipDrop };
}

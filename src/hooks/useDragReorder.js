import { useState } from 'react';

/**
 * Reorders an array immutably by moving an item from `fromIndex` to `toIndex`.
 */
export function arrayMove(list, fromIndex, toIndex) {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length
  ) {
    return list;
  }
  const next = [...list];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Provides HTML5 drag-and-drop props plus keyboard up/down move helpers for any list.
 */
export function useDragReorder(items, onReorder, { handleOnly = false } = {}) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [readyIndex, setReadyIndex] = useState(null);

  const getDragProps = (index) => ({
    draggable: handleOnly ? readyIndex === index : true,
    onDragStart: (e) => {
      setDragIndex(index);
      e.dataTransfer.effectAllowed = 'move';
      // Required in Firefox for drag to initiate
      e.dataTransfer.setData('text/plain', String(index));
    },
    onDragOver: (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (overIndex !== index) {
        setOverIndex(index);
      }
    },
    onDrop: (e) => {
      e.preventDefault();
      if (dragIndex !== null && dragIndex !== index) {
        onReorder(arrayMove(items, dragIndex, index));
      }
      setDragIndex(null);
      setOverIndex(null);
      setReadyIndex(null);
    },
    onDragEnd: () => {
      setDragIndex(null);
      setOverIndex(null);
      setReadyIndex(null);
    },
  });

  const getHandleProps = (index) => ({
    onMouseDown: () => setReadyIndex(index),
    onMouseUp: () => setReadyIndex(null),
  });

  const moveItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    onReorder(arrayMove(items, index, target));
  };

  return {
    dragIndex,
    overIndex,
    getDragProps,
    getHandleProps,
    moveItem,
  };
}

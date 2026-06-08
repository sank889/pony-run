export function setupInput({ canvas, touchButton, pauseButton, onPrimary, onPrimaryEnd, onPause }) {
  const handleKeyDown = (event) => {
    if (event.code === 'Space' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) onPrimary();
      return;
    }

    if (event.code === 'KeyP' || event.key === 'p' || event.key === 'P' || event.key === 'Escape') {
      if (event.repeat) return;
      event.preventDefault();
      onPause();
    }
  };

  const handleKeyUp = (event) => {
    if (event.code === 'Space' || event.key === ' ') {
      onPrimaryEnd();
    }
  };

  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('keyup', handleKeyUp);
  canvas.addEventListener('pointerdown', onPrimary);
  canvas.addEventListener('pointerup', onPrimaryEnd);
  canvas.addEventListener('pointerleave', onPrimaryEnd);
  pauseButton.addEventListener('click', onPause);
  touchButton.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    onPrimary();
  });
  touchButton.addEventListener('pointerup', onPrimaryEnd);
  touchButton.addEventListener('pointercancel', onPrimaryEnd);

  return () => {
    document.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('keyup', handleKeyUp);
    canvas.removeEventListener('pointerdown', onPrimary);
    canvas.removeEventListener('pointerup', onPrimaryEnd);
    canvas.removeEventListener('pointerleave', onPrimaryEnd);
    pauseButton.removeEventListener('click', onPause);
  };
}

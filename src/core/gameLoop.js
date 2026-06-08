export function createFixedFrameLoop(update) {
  let lastTime = performance.now();

  function frame(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;
    update(dt, timestamp);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

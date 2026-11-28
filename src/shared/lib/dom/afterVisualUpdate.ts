function afterVisualUpdate(callback?: () => void, useExtraFrame = false, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }

    let frame1Id = 0;
    let frame2Id = 0;
    let frame3Id = 0;

    const onAbort = () => {
      cancelAnimationFrame(frame1Id);
      cancelAnimationFrame(frame2Id);
      cancelAnimationFrame(frame3Id);

      reject(signal?.reason);
    };

    signal?.addEventListener('abort', onAbort, { once: true });

    frame1Id = requestAnimationFrame(() => {
      frame2Id = requestAnimationFrame(() => {
        if (useExtraFrame) {
          frame3Id = requestAnimationFrame(() => {
            signal?.removeEventListener('abort', onAbort);

            callback?.();
            resolve();
          });
        } else {
          signal?.removeEventListener('abort', onAbort);

          callback?.();
          resolve();
        }
      });
    });
  });
}

export { afterVisualUpdate };

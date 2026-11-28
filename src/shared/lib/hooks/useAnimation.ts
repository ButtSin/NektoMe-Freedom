import { useLayoutEffect, useState } from 'react';

import { afterVisualUpdate } from '../dom/afterVisualUpdate';

const useAnimation = (shouldRender: boolean, duration: number) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useLayoutEffect(() => {
    let timerId: number;
    const controller = new AbortController();
    const signal = controller.signal;

    if (shouldRender) {
      // eslint-disable-next-line @eslint-react/set-state-in-effect
      setIsMounted(true);

      afterVisualUpdate(
        () => {
          setIsVisible(true);
        },
        false,
        signal,
      ).catch((e) => {
        if (e.name !== 'AbortError') throw e;
      });
    } else {
      // eslint-disable-next-line @eslint-react/set-state-in-effect
      setIsVisible(false);

      timerId = setTimeout(() => {
        setIsMounted(false);
      }, duration);
    }

    return () => {
      clearTimeout(timerId);

      controller.abort();
    };
  }, [shouldRender, duration]);

  return { isVisible, isMounted };
};

export { useAnimation };

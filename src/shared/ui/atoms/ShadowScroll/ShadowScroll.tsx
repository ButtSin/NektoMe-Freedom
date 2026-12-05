import { useEffect, useRef } from 'react';

import { UTIL_CLASSES } from '@/shared/config/externalStateClasses';
import { afterVisualUpdate } from '@/shared/lib/dom/afterVisualUpdate';
import { pxToRem } from '@/shared/lib/dom/rootRem';

import styles from './ShadowScroll.module.scss';

type RGB = `rgb(${number}, ${number}, ${number})`;
type RGBA = `rgba(${number}, ${number}, ${number}, ${number})`;
type HEX = `#${string}`;
type HSL = `hsl(${number}, ${number}%, ${number}%)`;
type HSLA = `hsla(${number}, ${number}%, ${number}%, ${number})`;

type CSSColor = RGB | RGBA | HEX | HSL | HSLA | 'transparent' | 'currentColor';

interface ShadowScrollProps {
  height?: number;
  parentBackground?: CSSColor;
}

const ShadowScroll = ({ height = 50, parentBackground }: ShadowScrollProps) => {
  const shadowScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const shadow = shadowScrollRef.current;
    if (!shadow) return;

    const parent = shadow.parentElement;
    if (!parent) return;

    const shadowStyles = shadow.style;

    afterVisualUpdate(() => {
      shadow.classList.remove('disable-animation');
    });

    const initShadowStyles = () => {
      const parentStyles = getComputedStyle(parent);

      shadowStyles.setProperty('--heightCompensation', parent.clientHeight + 'px');
      shadowStyles.setProperty('--topOffset', parentStyles.paddingTop);
      shadowStyles.setProperty('--bottomOffset', parentStyles.paddingBottom);
      shadowStyles.setProperty('--leftOffset', parentStyles.paddingLeft);
      shadowStyles.setProperty('--rightOffset', parentStyles.paddingRight);
      shadowStyles.setProperty('--shadowHeight', pxToRem(height) + 'rem');
      shadowStyles.setProperty(
        '--shadowBackground',
        parentBackground || parentStyles.backgroundColor,
      );
      shadowStyles.setProperty(
        '--sizeFactor',
        parentStyles.position === 'static' || parentStyles.position === 'relative' ? '-1' : '-2',
      );
    };
    initShadowStyles();

    const metrics = {
      scrollTop: 0,
      scrollHeight: 0,
      clientHeight: 0,
    };

    const cacheMetrics = () => {
      metrics.scrollTop = parent.scrollTop;
      metrics.scrollHeight = parent.scrollHeight;
      metrics.clientHeight = parent.clientHeight;
    };
    const writeOpacity = () => {
      shadowStyles.setProperty(
        '--shadowTopOpacity',
        String(Math.min(metrics.scrollTop / height, 1)),
      );
      shadowStyles.setProperty(
        '--shadowBottomOpacity',
        String(
          Math.min((metrics.scrollHeight - metrics.clientHeight - metrics.scrollTop) / height, 1),
        ),
      );
    };
    const update = () => {
      cacheMetrics();
      writeOpacity();
    };
    update();

    let rafId: null | DOMHighResTimeStamp = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        update();
      });
    };

    const ro = new ResizeObserver(update);
    const observeChildren = () => {
      for (const child of parent.children) {
        ro.observe(child);
      }
    };
    observeChildren();

    const mo = new MutationObserver(observeChildren);
    mo.observe(parent, { childList: true, subtree: true });

    parent.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      parent.removeEventListener('scroll', onScroll);
      ro.disconnect();
      mo.disconnect();

      if (typeof rafId !== 'number') return;
      cancelAnimationFrame(rafId);
    };
  }, [height, parentBackground]);

  return (
    <div className={`${styles.shadow} ${UTIL_CLASSES.disableAnimation}`} ref={shadowScrollRef} />
  );
};

export { ShadowScroll };

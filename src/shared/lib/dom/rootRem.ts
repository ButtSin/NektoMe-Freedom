let cachedRootRem: null | number = null;

const getRootRem = (forceUpdate = false) => {
  if (forceUpdate || cachedRootRem === null) {
    cachedRootRem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  }
  return cachedRootRem;
};

const pxToRem = (value: string | number, rem = getRootRem()) => {
  if (!(rem > 0)) throw new Error(`rem must be > 0, got ${rem}`);

  if (typeof value === 'string') {
    value = parseFloat(value);
  }

  return isNaN(value) ? 0 : value / rem;
};

const remToPx = (value: string | number, rem = getRootRem()) => {
  if (!(rem > 0)) throw new Error(`rem must be > 0, got ${rem}`);

  if (typeof value === 'string') {
    value = parseFloat(value);
  }

  return isNaN(value) ? 0 : value * rem;
};

const refreshRootRem = () => getRootRem(true);

export { getRootRem, pxToRem, refreshRootRem, remToPx };

import browser from 'webextension-polyfill';

const browserApi = browser;

const getManifest = () => browserApi.runtime.getManifest();

export { browserApi, getManifest };

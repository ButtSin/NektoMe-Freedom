import { getManifest } from './browserApi';

interface ExtensionInfo {
  EXTENSION_NAME: string;
  EXTENSION_VERSION: string;
}

let extensionInfo: ExtensionInfo | null = null;

const getExtensionInfo = () => {
  if (!extensionInfo) {
    const manifest = getManifest();

    const EXTENSION_NAME = manifest.name;
    const EXTENSION_VERSION = manifest.version;

    extensionInfo = { EXTENSION_NAME, EXTENSION_VERSION };
  }

  return extensionInfo;
};

export { getExtensionInfo };

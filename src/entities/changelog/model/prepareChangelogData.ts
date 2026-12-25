import { compareVersions } from '../lib/compareVersions';
import type { ChangelogDataType } from '../ui/changelogData';

const prepareChangelogData = (data: ChangelogDataType[]) =>
  [...data].sort((a, b) => compareVersions(a.value, b.value));

export { prepareChangelogData };

import type { BuilderConfig } from '@dephub/layer';

import { writeLayerEntry } from '@dephub/layer-entry';

import { parseJson } from '#/utils/parse.ts';

export const jsonBuilderConfig: BuilderConfig<unknown> = {
  name: __PKG_NAME__.split('/')[1],
  outExtension: '.json',
  parser: parseJson,
  pattern: '**/*.json',
  tasks: [writeLayerEntry],
  version: __PKG_VERSION__,
};

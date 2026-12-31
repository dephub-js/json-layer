#!/usr/bin/env node
import { useCli } from '@dephub/layer';

import { jsonBuilderConfig } from '#/utils/config.ts';

await useCli({
  defaultConfigPath: 'json-layer.config.ts',
  description: __PKG_DESCRIPTION__,
  ...jsonBuilderConfig,
});

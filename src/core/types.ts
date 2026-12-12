import type { LayerConfig } from '@dephub/layer';

/**
 * Layer configuration specialized for JSON parsing (`TParser = unknown`).
 *
 * @template TSchemas - Schema definitions indexed by content group.
 */
export type JsonLayerConfig<
  TSchemas extends Record<string, any> = Record<never, any>,
> = LayerConfig<TSchemas, unknown>;

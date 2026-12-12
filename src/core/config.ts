import { type DefineConfig, useConfig } from '@dephub/layer';

/**
 * `defineConfig` helper pre-bound to `unknown` as the parser type.
 *
 * Use it to author `json-layer.config.ts` with full type inference.
 *
 * @example
 * ```ts
 * // json-layer.config.ts
 * import { defineConfig } from '@dephub/json-layer';
 *
 * export default defineConfig({
 *   contentDir: './content/services',
 *   outDir: './dist/services',
 * });
 * ```
 */
export const defineConfig: DefineConfig<unknown> = useConfig();

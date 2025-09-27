import { Surface } from "../surface";
import { PanZoomBounds } from '../pan-zoom';
/**
 * @internal
 */
export interface InternalSurfacePluginOptions {
    bounds?: PanZoomBounds;
}
/**
 * Base interface for Surface plugin options.
 * @group Components
 * @category Surface
 */
export interface SurfacePluginOptions {
}
/**
 * Defines a surface plugin
 * @group Components
 * @category Surface
 */
export interface SurfacePlugin {
    initialise(surface: Surface, options: SurfacePluginOptions & InternalSurfacePluginOptions): boolean;
    destroy(): void;
    reset(): void;
}
/**
 * A full surface plugin spec - name and options.
 * @group Components
 * @category Surface
 */
export type FullPluginSpec = {
    type: string;
    options: any;
};
/**
 * A surface plugin spec - either just its name, or its name and options
 * @group Components
 * @category Surface
 */
export type SurfacePluginSpec = string | FullPluginSpec;

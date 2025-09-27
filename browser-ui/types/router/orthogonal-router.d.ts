import { RouterLine, RouterRegion } from "./common";
import { EdgeRouterOptions } from "../browser-ui-plugin-edge-routing/index";
import { PointXY } from "../core/util";
/**
 * Available values for `OrthogonalRouteMode`.
 * @group Plugins
 * @category Edge Routing
 */
export declare enum OrthogonalRouterModes {
    bus = "bus",
    separate = "separate"
}
/**
 * How to draw edges in 'orthogonal' mode in the edge router plugin. `bus` collates lines that are traversing a segment together
 * into one line. `separate` draws lines that are traversing a segment together as parallel lines.
 * @group Plugins
 * @category Edge Routing
 */
export type OrthogonalRouterMode = keyof typeof OrthogonalRouterModes;
/**
 * @internal
 */
export interface OrthogonalRouterOptions extends EdgeRouterOptions<OrthogonalRouterRegion> {
    axis: number;
    mode?: OrthogonalRouterMode;
    pad?: number;
}
/**
 * @internal
 */
export interface OrthogonalRouterRegion extends RouterRegion {
    lineSets: Array<Array<RouterLine>>;
}
/**
 * Route a set of orthogonal lines through a series of regions.
 * @param gates
 * @param edges
 * @param vertices
 * @param regions
 * @param mode
 * @internal
 */
export declare function orthogonalRouter(options: OrthogonalRouterOptions): Record<string, Array<PointXY>>;

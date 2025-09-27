import { EdgeRouterOptions } from "../browser-ui-plugin-edge-routing/index";
import { PointXY } from "../core/util";
/**
 * @internal
 */
export interface DirectRouterOptions extends EdgeRouterOptions {
}
/**
 * @internal
 * @param options
 */
export declare function directRouter(options: DirectRouterOptions): Record<string, Array<PointXY>>;

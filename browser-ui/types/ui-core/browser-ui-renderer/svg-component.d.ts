import { Extents } from "../util/util";
import { BrowserJsPlumbInstance } from "./browser-jsplumb-instance";
import { PaintStyle } from "../common/paint-style";
import { Connector } from "../common/connector";
import { SvgEndpointRepresentation } from "./svg-element-endpoint";
/**
 * @internal
 */
export interface SvgConnector extends Connector {
    canvas: SVGElement;
    bgPath?: SVGElement;
    path?: SVGElement;
    classesToAddWhenRendered?: Array<string>;
}
export declare class SvgComponent {
    static paint<E>(connector: SvgConnector | SvgEndpointRepresentation<any>, instance: BrowserJsPlumbInstance, paintStyle: PaintStyle, extents?: Extents): void;
}

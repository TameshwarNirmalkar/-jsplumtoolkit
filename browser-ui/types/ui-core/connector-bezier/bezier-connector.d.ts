import { BezierConnectorBase, AbstractBezierOptions } from "./abstract-bezier-connector";
import { Connection } from "../core/connector/connection-impl";
/**
 * Options for the Bezier connector.
 * @group Connectors
 * @category Bezier
 */
export interface BezierConnectorOptions extends AbstractBezierOptions {
    /**
     * Where to put the control point relative to the source/target. The number provided here should be a decimal, whose value
     * defines the proportional distance between the source and target that the control point should be located at.
     * The default value is 0.45. Larger values will make the Bezier curvier.
     */
    scale?: number;
    /**
     * Defaults to false. When true, the Bezier is painted with the legacy
     * strategy, which is to position the major anchor for the bezier curve a fixed
     * number of pixels from its associated anchor, whose value you can control
     * via the `curviness` parameter.
     */
    legacyPaint?: boolean;
}
/**
 * Defines the Bezier connector type. Use `CubicBezierConnector.type` in preference to the string "Bezier" to avoid tree shaking issues.
 * @internal
 */
export declare const CONNECTOR_TYPE_CUBIC_BEZIER = "Bezier";
/**
 * @internal
 */
export interface CubicBezierConnector extends BezierConnectorBase {
    majorAnchor: number;
    minorAnchor: number;
    curviness: number;
    scale: number;
    legacyPaint: boolean;
}
/**
 * @param connection
 * @param params
 * @internal
 */
export declare function _createCubicBezierConnector(connection: Connection<any>, params: BezierConnectorOptions): CubicBezierConnector;
/**
 * Bezier connector. Use `BezierConnector.type` in preference to `CONNECTOR_TYPE_CUBIC_BEZIER` to avoid tree shaking issues.
 * @deprecated This is an alias for CubicBezierConnector and will be removed in a future release.
 * @group Connectors
 * @category Bezier
 */
export declare class BezierConnector {
    static type: string;
}
/**
 * Bezier connector. Use `CubicBezierConnector.type` in preference to `CONNECTOR_TYPE_CUBIC_BEZIER` to avoid tree shaking issues.
 * @group Connectors
 * @category Bezier
 */
export declare class CubicBezierConnector {
    static type: string;
}

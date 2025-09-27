/**
 * The bezier connector's internal representation of a path.
 */
import { Connector, ConnectorOptions, ConnectorPathConstrainment, Geometry } from "../common/connector";
import { Connection } from "../core/connector/connection-impl";
import { PointXY } from "../../core/util";
/**
 * Defines the geometry used by a cubic bezier connector.
 * @group Connectors
 * @category Bezier
 */
export interface BezierConnectorGeometry extends Geometry {
    controlPoints: [
        PointXY,
        PointXY
    ];
}
/**
 * Base options interface for Quadratic and Cubic Bezier connectors.
 * @group Connectors
 * @category Bezier
 */
export interface AbstractBezierOptions extends ConnectorOptions {
    /**
     * Whether or not to show connections whose source and target is the same element.
     */
    showLoopback?: boolean;
    /**
     * A measure of how "curvy" the bezier is. In terms of maths what this translates to is how far from the curve the control points are positioned.
     */
    curviness?: number;
    proximityLimit?: number;
    orientation?: string;
    loopbackRadius?: number;
}
/**
 * This is the default location of a Cubic Bezier connector's control point,
 * relative to the distance between the two anchors. It is used as the default
 * value for the Bezier connector's "scale". A larger value will make the
 * connector "curvier".
 * @group Connectors
 * @category Bezier
 */
export declare const DEFAULT_BEZIER_CONTROL_POINT_SCALE = 0.45;
/**
 * @internal
 * @private
 */
export interface BezierConnectorBase extends Connector {
    showLoopback: boolean;
    curviness: number;
    proximityLimit: number;
    orientation: string;
    loopbackRadius: number;
    clockwise: boolean;
    isLoopbackCurrently: boolean;
    geometry: BezierConnectorGeometry;
    constrain: ConnectorPathConstrainment;
    smooth: boolean;
}
/**
 * @param connection
 * @param params
 * @internal
 */
export declare function createAbstractBezierConnector(type: string, connection: Connection<any>, params: AbstractBezierOptions): BezierConnectorBase;

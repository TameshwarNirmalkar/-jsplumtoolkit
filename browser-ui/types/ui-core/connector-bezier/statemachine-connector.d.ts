import { BezierConnectorBase, AbstractBezierOptions } from "./abstract-bezier-connector";
import { Connection } from "../core/connector/connection-impl";
import { PointXY } from "../../core/util";
/**
 * @group Connectors
 * @category Quadratic Bezier
 */
export interface QuadraticBezierConnectorOptions extends AbstractBezierOptions {
}
/**
 * Defines the quadratic bezier (state machine) connector type. Use `QuadraticBezierConnector.type` in preference to `CONNECTOR_TYPE_QUADRATIC_BEZIER` to avoid tree shaking issues.
 * @internal
 */
export declare const CONNECTOR_TYPE_QUADRATIC_BEZIER = "StateMachine";
/**
 * Internal definition of quadratic bezier
 * @internal
 */
export interface QuadraticBezierConnector extends BezierConnectorBase {
    _controlPoint: PointXY;
}
/**
 * @param connection
 * @param params
 * @internal
 */
export declare function _createQuadraticBezierConnector(connection: Connection<any>, params: QuadraticBezierConnectorOptions): QuadraticBezierConnector;
/**
 * StateMachine connector. Use `QuadraticBezierConnector.type` in preference to the `StateMachineConnector.type` to avoid tree shaking issues.
 * @deprecated This is now an alias for {@link QuadraticBezierConnector}, and will be removed in a future release.
 * @group Connectors
 * @category Quadratic Bezier
 */
export declare class StateMachineConnector {
    static type: string;
}
/**
 * QuadraticBezier connector. Use `QuadraticBezierConnector.type` in preference to the string "QuadraticBezier" to avoid tree shaking issues.
 * @group Connectors
 * @category Quadratic Bezier
 */
export declare class QuadraticBezierConnector {
    static type: string;
}

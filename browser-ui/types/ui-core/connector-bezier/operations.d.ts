import { BezierConnectorBase, BezierConnectorGeometry } from "./abstract-bezier-connector";
import { ConnectorComputeParams, PaintGeometry } from "../core/connector/abstract-connector";
import { CubicBezierConnector } from "./bezier-connector";
import { QuadraticBezierConnector } from "./statemachine-connector";
import { AnchorPlacement } from "../core/factory/definitions";
import { Connection } from "../core/connector/connection-impl";
/**
 * @internal
 * @private
 * @param bc
 */
export declare function exportBezierGeometry(bc: BezierConnectorBase): BezierConnectorGeometry;
/**
 * @internal
 * @param bc
 * @param paintInfo
 * @param p
 * @param sp
 * @param tp
 * @param _w
 * @param _h
 * @private
 */
export declare function _computeCubicBezier(bc: CubicBezierConnector, paintInfo: PaintGeometry, p: ConnectorComputeParams, sp: AnchorPlacement, tp: AnchorPlacement, _w: number, _h: number): void;
/**
 * @internal
 * @param bc
 * @param paintInfo
 * @param params
 * @param sp
 * @param tp
 * @param w
 * @param h
 * @private
 */
export declare function _computeQuadraticBezier(bc: QuadraticBezierConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams, sp: AnchorPlacement, tp: AnchorPlacement, w: number, h: number): void;
/**
 * @internal
 * @private
 * @param bc
 * @param paintInfo
 * @param p
 */
export declare function computeBezierConnector(bc: BezierConnectorBase, paintInfo: PaintGeometry, p: ConnectorComputeParams): void;
/**
 * @internal
 * @private
 * @param g
 * @param dx
 * @param dy
 */
export declare function transformBezierGeometry(g: BezierConnectorGeometry, dx: number, dy: number): BezierConnectorGeometry;
/**
 * @internal
 * @private
 * @param connection
 * @param geometry
 */
export declare function importBezierGeometry(connection: Connection<any>, geometry: BezierConnectorGeometry): boolean;

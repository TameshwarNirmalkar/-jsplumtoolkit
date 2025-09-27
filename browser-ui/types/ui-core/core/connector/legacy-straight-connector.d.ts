import { ConnectorComputeParams, PaintGeometry } from "./abstract-connector";
import { Connection } from "./connection-impl";
import { Connector, ConnectorOptions } from "../../common/connector";
import { AnchorPlacement } from "../factory/definitions";
export interface LegacyStraightConnectorGeometry {
    source: AnchorPlacement;
    target: AnchorPlacement;
}
export declare const CONNECTOR_TYPE_LEGACY_STRAIGHT = "StraightLegacy";
export interface LegacyStraightConnector extends Connector {
}
/**
 * @internal
 * @param sc
 * @param paintInfo
 * @param p
 */
export declare function computeLegacyStraightConnector(sc: LegacyStraightConnector, paintInfo: PaintGeometry, p: ConnectorComputeParams): void;
/**
 * @internal
 * @param g
 * @param dx
 * @param dy
 */
export declare function transformLegacyStraightGeometry(g: LegacyStraightConnectorGeometry, dx: number, dy: number): LegacyStraightConnectorGeometry;
/**
 * Create a Straight connector.
 * @param connection
 * @param params
 * @internal
 */
export declare function _createLegacyStraightConnector(connection: Connection<any>, params: ConnectorOptions): LegacyStraightConnector;
/**
 * Original Straight connector. As of 6.90.0, the original Segmented
 * connector has been renamed Straight, and behaves identically when there
 * is only one segment.
 * @public
 * @deprecated
 */
export declare class LegacyStraightConnector {
    static type: string;
}

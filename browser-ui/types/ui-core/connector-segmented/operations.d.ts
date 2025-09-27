import { StraightConnectorSegment, StraightConnector, StraightConnectorGeometry } from "./segmented-connector";
import { ConnectorComputeParams, PaintGeometry } from "../core/connector/abstract-connector";
import { AnchorPlacement } from "../core/factory/definitions";
import { Connection } from "../core/connector/connection-impl";
import { IOrthogonalConnector } from "../connector-orthogonal/definitions";
import { PointXY } from "../../core/util";
/**
 * Trim the segments of any that have zero length, then either smooth them and apply, or just apply.
 * @param conn
 * @param segments
 * @private
 * @internal
 */
export declare function _writeSegmentedConnectorSegments(conn: StraightConnector, segments: Array<StraightConnectorSegment>): Array<StraightConnectorSegment>;
/**
 * Compute the line angle for the given segment.
 * @param cs
 * @internal
 */
export declare function segmentLineAngle(cs: StraightConnectorSegment): number;
/**
 * @internal
 * @private
 */
export declare function connectorSegmentLength(s: StraightConnectorSegment): number;
/**
 * Default straight path compute writes a segment for each stub and a segment joining them. If the stubs have 0 length they are trimmed.
 * @param sc
 * @param paintInfo
 * @param params
 * @internal
 */
export declare function defaultStraightPathCompute(sc: StraightConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): Array<StraightConnectorSegment>;
/**
 * This is v2. Retain this.
 * @param sc
 * @param paintInfo
 * @param params
 * @internal
 */
export declare function computeStraightConnector(sc: StraightConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): void;
/**
 * This is v2. Retain this.
 * @param g
 * @param dx
 * @param dy
 * @internal
 */
export declare function transformSegmentedGeometry(g: StraightConnectorGeometry, dx: number, dy: number): StraightConnectorGeometry;
/**
 * This is v2. Retain this.
 * @param sc
 * @param geometry
 * @internal
 */
export declare function importSegmentedGeometry(connection: Connection<any>, geometry: {
    source: AnchorPlacement;
    target: AnchorPlacement;
    segments: Array<PointXY>;
}): boolean;
/**
 * @param segments
 * @internal
 */
export declare function transformSegmentedFromAbsolute<S extends StraightConnectorSegment = StraightConnectorSegment>(segments: Array<S>): Array<S>;
/**
 * @param sc
 * @internal
 */
export declare function exportSegmentedGeometry(sc: IOrthogonalConnector | StraightConnector): StraightConnectorGeometry;
/**
 * @internal
 * @param sc
 * @private
 */
export declare function _updateSegmentedConnectorFromAbsolute(sc: StraightConnector): void;

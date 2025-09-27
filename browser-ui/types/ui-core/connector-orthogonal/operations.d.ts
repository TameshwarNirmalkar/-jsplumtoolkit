import { ConnectorComputeParams, PaintGeometry } from "../core/connector/abstract-connector";
import { ViewportElement } from "../core/viewport";
import { IOrthogonalConnector, OrthogonalSegment, SegmentMoveResult } from "./definitions";
import { AnchorPlacement } from "../core/factory/definitions";
import { Connection } from "../core/connector/connection-impl";
import { StraightConnector } from "../connector-segmented/segmented-connector";
import { PointXY } from "../../core/util";
/**
 * @internal
 * @param connection
 * @param geometry
 * @private
 */
export declare function _importOrthogonalGeometry(connection: Connection<any>, geometry: {
    source: AnchorPlacement;
    target: AnchorPlacement;
    segments: Array<PointXY>;
}): boolean;
/**
 * Updates an orthogonal connector that has user path edits, if the source or target position for this connector has changed since
 * it was last painted.
 * @param sp
 * @param tp
 * @param oc
 * @param paintInfo
 * @param params
 * @internal
 */
export declare function updateEditedOrthogonalConnector(sp: AnchorPlacement, tp: AnchorPlacement, oc: IOrthogonalConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): void;
/**
 * @internal
 * @param oc
 * @param paintInfo
 * @param params
 * @private
 */
export declare function _computeOrthogonalConnector(oc: IOrthogonalConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): void;
/**
 * @internal
 * @param oc
 * @param segment
 * @param pos
 * @private
 */
export declare function _setOrthogonalSegmentPosition(oc: IOrthogonalConnector, segment: OrthogonalSegment, pos: [number, number], sourceInfo: ViewportElement<any>, targetInfo: ViewportElement<any>, doNotRunVertexAvoidance?: boolean): SegmentMoveResult;
export declare function _trimOrthogonalSegments(segments: Array<OrthogonalSegment>): Array<OrthogonalSegment>;
/**
 * @internal
 * @param oc
 * @private
 */
export declare function _trimOrthogonalConnector(oc: IOrthogonalConnector): void;
/**
 * @internal
 * @private
 * @param oc
 * @param segments
 * @param paintInfo
 */
export declare function _writeOrthogonalSegments(oc: IOrthogonalConnector | StraightConnector, segments: Array<OrthogonalSegment>, paintInfo: PaintGeometry): void;
/**
 * @internal
 * @param oc
 * @param idx
 * @param orientation
 * @private
 */
export declare function _setOrthogonalAnchorOrientation(oc: IOrthogonalConnector | StraightConnector, idx: number, orientation: number[]): void;

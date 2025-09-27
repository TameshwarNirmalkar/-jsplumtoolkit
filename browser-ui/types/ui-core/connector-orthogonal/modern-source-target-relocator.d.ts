import { ConnectorComputeParams, PaintGeometry } from "../core/connector/abstract-connector";
import { IOrthogonalConnector, OrthogonalSegment } from "./definitions";
/**
 * A rewrite of the code that rewrites orthogonal connectors as the user drags, available from 6.40.0 onwards
 * @internal
 * @param sourceMoved
 * @param targetMoved
 * @param oc
 * @param paintInfo
 * @param params
 */
export declare function modernSourceAndTargetRelocation(sourceMoved: boolean, targetMoved: boolean, oc: IOrthogonalConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): void;
/**
 * @internal
 * @param index
 * @param oc
 * @param paintInfo
 * @param params
 */
export declare function stubRelocator(index: 0 | 1, oc: IOrthogonalConnector, paintInfo: PaintGeometry, params: ConnectorComputeParams): void;
/**
 * @internal
 * @param oc
 * @param segments
 * @private
 *
 * Removes segments that are smaller than the connector's stub and which lie between two segments of the other orientation - basically the bottom edge of a U shape.
 * this only applies for segments which are not attached to one of the stubs, and it's only U shape:
 *
 * |
 * --------------------
 *                     |
 *     ----------------
 *     |
 *
 * Here we'd rewrite to
 *
 * |
 * ----
 *     |
 *     |
 *
 *
 *
 */
export declare function _removeShortSegments(oc: IOrthogonalConnector, segments: Array<OrthogonalSegment>): Array<OrthogonalSegment>;

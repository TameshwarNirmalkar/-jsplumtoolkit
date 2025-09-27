import { AnchorComputeParams, AnchorPlacement, AnchorRecord, Face, LightweightAnchor, LightweightContinuousAnchor } from "../factory/definitions";
import { LightweightFloatingAnchor } from "../factory/anchor-record-factory";
import { SortFunction } from "../../util/util";
import { ViewportElement } from "../viewport";
import { Endpoint } from "../endpoint/endpoint";
import { Connection } from "../connector/connection-impl";
import { PointXY, RectangleXY, Size } from "../../../core/util";
/**
 * @internal
 */
export declare const edgeSortFunctions: Record<string, SortFunction<AnchorListEntry>>;
/**
 * @internal
 */
export interface ConnectionFacade {
    endpoints: [Endpoint<any>, Endpoint<any>];
    placeholder?: boolean;
}
/**
 * @internal
 */
export interface OrientationResult {
    orientation?: string;
    a: [Face, Face];
    theta?: number;
    theta2?: number;
}
/**
 * @internal
 */
export type AnchorListEntry = {
    theta: number;
    order: number;
    c: ConnectionFacade;
    b: boolean;
    elId: string;
    epId: string;
};
/**
 * @internal
 */
export type AnchorLists = {
    top: Array<AnchorListEntry>;
    right: Array<AnchorListEntry>;
    bottom: Array<AnchorListEntry>;
    left: Array<AnchorListEntry>;
};
/**
 * @internal
 */
export type ContinuousAnchorPlacement = {
    x: number;
    y: number;
    xLoc: number;
    yLoc: number;
    c: ConnectionFacade;
};
/**
 * @internal
 */
export declare function _placeAnchorsOnLine<E>(element: ViewportElement<E>, connections: Array<AnchorListEntry>, horizontal: boolean, otherMultiplier: number, reverse: boolean): Array<ContinuousAnchorPlacement>;
/**
 * @internal
 * @param a
 */
export declare function _isContinuousAnchor(a: LightweightAnchor): a is LightweightContinuousAnchor;
/**
 * @internal
 * @param a
 */
export declare function _isFloatingAnchor(a: LightweightAnchor): a is LightweightFloatingAnchor;
/**
 * @internal
 * @param a
 */
export declare function _isDynamicAnchor(a: LightweightAnchor): boolean;
/**
 * @internal
 * @param anchor
 */
export declare function _getCurrentAnchorLocation(anchor: LightweightAnchor): [number, AnchorRecord];
/**
 * Create a padded rectangle around the given point. The point lies on one edge of the resulting rectangle: it is not
 * in the center. The rectangle represents whitespace around some anchor point but does not spill over into the vertex
 * on which the anchor resides.
 * @param point
 * @param face
 * @param size
 * @internal
 */
export declare function _padPointForFace(point: PointXY, face: Face, size: number): RectangleXY;
export declare function _padPointForFace2(point: PointXY, face: Face, size: number): RectangleXY;
/**
 * Create a padded rectangle around the given point. The point lies on one edge of the resulting rectangle: it is not
 * in the center. The rectangle represents whitespace around some anchor point but does not spill over into the vertex
 * on which the anchor resides.
 * @param point
 * @param ox Orientation in X
 * @param oy Orientation in Y
 * @param mainAxisSize Size of the rectangle in the main axis
 * @param otherAxisSize Size of the rectangle in the axis orthogonal to main axis
 * @internal
 */
export declare function _padPoint(point: PointXY, ox: number, oy: number, mainAxisSize: number, otherAxisSize: number): RectangleXY;
/**
 * For the given anchor point, constructs a padded box around it to use to check if the anchor is too
 * close to some other element, and a different anchor location might be preferred. If the connection has no
 * connector registered it means it is still being created, so we just pass back a 1x1 rectangle with the given point
 * as origin.
 * @param p
 * @param ox
 * @param oy
 * @param connection
 * @private
 */
export declare function _padAnchorPoint(p: PointXY, ox: -1 | 0 | 1, oy: -1 | 0 | 1, connection: Connection<any>): RectangleXY;
/**
 * @internal
 * @param loc
 * @param xy
 * @param wh
 * @param params
 * @private
 */
export declare function _computeSingleLocation(loc: AnchorRecord, xy: PointXY, wh: Size, params: AnchorComputeParams): AnchorPlacement;

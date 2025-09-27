import { RedrawResult, Router } from "./router";
import { AnchorComputeParams, AnchorPlacement, AnchorSpec, FACE_BOTTOM, ComputedPosition, Face, FACE_LEFT, LightweightAnchor, LightweightContinuousAnchor, Orientation, FACE_RIGHT, FACE_TOP } from "../factory/definitions";
import { Connector } from "../../common/connector";
import { Endpoint } from "../endpoint/endpoint";
import { Connection } from "../connector/connection-impl";
import { ViewportElement } from "../viewport";
import { JsPlumbInstance } from "../core";
import { ConnectorComputeParams } from "../connector/abstract-connector";
import { AnchorLists, OrientationResult } from "./router-utils";
import { PointXY } from "../../../core/util";
import { AStarGrid } from "../../../core/astar/astar-util";
/**
 * Base router options. Placeholder interface for subclasses.
 */
export interface BaseRouterOptions {
    gridCellSize?: number;
    avoidVertices?: boolean;
    vertexBuffer?: number;
    vertexBorder?: number;
}
/**
 * Base class for routers
 * @internal
 */
export declare abstract class BaseRouter<T extends {
    E: unknown;
}> implements Router<T, LightweightAnchor> {
    instance: JsPlumbInstance;
    anchorLists: Map<string, AnchorLists>;
    anchorLocations: Map<string, AnchorPlacement>;
    protected readonly _avoidVertices: boolean;
    protected readonly _gridCellSize: number;
    protected _vertexBuffer: number;
    protected _vertexBorder: number;
    protected _grid: AStarGrid;
    protected constructor(instance: JsPlumbInstance, options?: BaseRouterOptions);
    /**
     * @internal
     * @param c
     * @private
     */
    protected _computeObstaclePadding(c: Connector): number;
    getAnchorOrientation(anchor: LightweightAnchor): Orientation;
    /**
     * Sets the current anchor index in an anchor that has more than one location. If a connector is passed
     * in here this method also fires an internal event, which is used elsewhere to cleanup edits.
     * @internal
     * @param anchor
     * @param idx
     * @param connection
     */
    _setCurrentLocation(anchor: LightweightAnchor, idx: number, connection: Connection<any>): void;
    /**
     * Computes the position for an anchor that is neither floating nor continuous. This case covers what
     * was previously both DynamicAnchor and Anchor, since those concepts have now been folded into
     * a single concept - any given anchor has one or more locations.
     * @param anchor
     * @param params
     */
    private _defaultAnchorCompute;
    protected _placeAnchors(elementId: string, _anchorLists: AnchorLists): void;
    private _updateAnchorList;
    private _removeEndpointFromAnchorLists;
    computeAnchorLocation(anchor: LightweightAnchor, params: AnchorComputeParams): AnchorPlacement;
    private _distance;
    computePath(connection: Connection<T["E"]>, timestamp: string): void;
    abstract _doComputePath(connection: Connection<T["E"]>, connector: Connector, params: ConnectorComputeParams, timestamp: string, sourceMoved: boolean, targetMoved: boolean): void;
    getEndpointLocation(endpoint: Endpoint<any>, params: AnchorComputeParams): AnchorPlacement;
    getEndpointOrientation(ep: Endpoint<any>): Orientation;
    setAnchorOrientation(anchor: LightweightAnchor, orientation: Orientation): void;
    isDynamicAnchor(ep: Endpoint<any>): boolean;
    isFloating(ep: Endpoint<any>): boolean;
    prepareAnchor(params: AnchorSpec | Array<AnchorSpec>): LightweightAnchor;
    /**
     * @internal
     * @param a
     * @param face
     * @param otherFace
     * @param vp
     * @param otherElement
     * @param threshold
     * @param refMidpoints
     * @param otherMidpoints
     * @param occupiedCheck
     */
    isEdgeSupported(a: LightweightContinuousAnchor, face: Face, otherFace: Face, vp: ViewportElement<any>, otherElement: ViewportElement<any>, threshold: number, refMidpoints: {
        [FACE_TOP]: PointXY;
        [FACE_LEFT]: PointXY;
        [FACE_RIGHT]: PointXY;
        [FACE_BOTTOM]: PointXY;
    }, otherMidpoints: {
        [FACE_TOP]: PointXY;
        [FACE_LEFT]: PointXY;
        [FACE_RIGHT]: PointXY;
        [FACE_BOTTOM]: PointXY;
    }, occupiedCheck: (edge: string) => boolean): boolean;
    _orientationCache: Map<string, OrientationResult>;
    _orientationCacheTimestamp: string;
    private _calculateOrientation;
    /**
     * @internal
     * @param a
     * @param face
     * @param overrideLock
     */
    _setCurrentContinuousAnchorFace(a: LightweightContinuousAnchor, face: Face, connection: Connection<any>, anchorIndex: number, overrideLock?: boolean): void;
    /**
     * @internal
     * @param a
     */
    lock(a: LightweightAnchor): void;
    /**
     * @internal
     * @param a
     */
    unlock(a: LightweightAnchor): void;
    /**
     * Attempts to set the location in the given anchor whose x/y matches the coordinates given. An anchor may have more than
     * one declared location. This method provides a means for setting the active location based upon matching its x/y values.
     * @param a
     * @param coords
     * @returns true if a matching location was found and activated, false if not.
     * @internal
     */
    selectAnchorLocation(a: LightweightAnchor, coords: {
        x: number;
        y: number;
    }): boolean;
    redraw(elementId: string, timestamp?: string, offsetToUI?: PointXY): RedrawResult;
    reset(): void;
    setAnchor(endpoint: Endpoint<any>, anchor: LightweightAnchor): void;
    setConnectionAnchors(conn: Connection<any>, anchors: [LightweightAnchor, LightweightAnchor]): void;
    /**
     * Computes the position for an anchor that has only a single location. This is analogous to the
     * original `Anchor` class.
     * @param anchor
     * @param params
     * @internal
     */
    private _singleAnchorCompute;
    /**
     * Picks a location from `locations` that is closest to the given target, whose location and
     * position are defined by `txy` and `twh`.  The reference element's position and location are given by
     * `xy` and `wh`. If a connection is supplied it has `avoidVertices` set, the anchor location is tested
     * to ensure that it does not intersect any vertices.
     *
     * The main failing with this method is that it uses the center of the other element as the position to
     * calculate distance from. It's not always the case that the center of the element should be used: there are a few others
     * I can think of:
     *
     * - One slightly better approach would be to find the face on the other element that is closest, and then find the
     * closest anchor location to that face. But where on that face? Anywhere? I guess so. it's a "closest point to
     * this line" problem.
     *
     * - Another approach would be if we knew the anchor point of the other element. Then we would use that instead
     * of the element's center. This could work for static anchors (although do we have that anchor point available
     * at the time we call this methos?) but for dynamic anchors how would it work? The other anchor's location ought
     * to vary to be closest to this element...it's like we have to compare all of the locations in the two and find a pair
     * that is closest. That could work in theory but perhaps is computationally expensive, particularly for things like
     * perimeter anchors, and again, do we even have knowledge of the other anchor when this method is invoked?
     *
     * - One last consideration is that circular anchors demo: a point on the element which should be the anchor point,
     * but not exactly that point, rather a circle around it. This is a nice effect, and I have approximated it
     * with a version of the perimeter anchor that figures out the coords of the points on the perimeter of the circle
     * we want to follow, and although this kind of works it falls foul of the fact that distances are computed to
     * the element's center: in this case we want the distance to be computed to the center of the other little
     * circular anchor - basically, to some static point on the other element that is not the center. Once again we need
     * knowledge of the other anchor. But is there a way to model this by attaching the reference point to each of the
     * dynamic anchors?  "This anchor consists of all these points and a focus of [x,y]", for example. But if we're
     * going to do that, why not go the whole hog and introduce an anchor type like "this anchor is a circle of radius
     * 10 pixels around the point {x:0.5, y:0.75} on the element". Or, even, "it's a circle around the DOM element
     * with selector '.my-source-anchor', and make it a circle" ? And would the implementation need to be done as a
     * whole bunch of points?  Could it not be done by saying it's a circle, you do that math, when you need to ? And
     * having said that, can there also be some anchor that says, "it's a rectangle, you do the math", which could be
     * used on entire vertices or localised to some point?  This makes me think of that gojs demo where the anchor
     * point slides around the perimeter.
     *
     *
     * @param xy
     * @param wh
     * @param txy
     * @param twh
     * @param rotation
     * @param targetRotation
     * @param locations
     * @internal
     */
    private _anchorSelector;
    private _floatingAnchorCompute;
    protected _setComputedPosition(anchor: LightweightAnchor, pos: ComputedPosition, timestamp?: string): ComputedPosition;
    /**
     * There is a unit test for this but it's not called anywhere in the code. Can it be thrown away?
     * @param a
     * @internal
     */
    lockCurrentAxis(a: LightweightContinuousAnchor): void;
    /**
     * There is a unit test for this but it's not called anywhere in the code. Can it be thrown away?
     * @param a
     * @internal
     */
    unlockCurrentAxis(a: LightweightContinuousAnchor): void;
}

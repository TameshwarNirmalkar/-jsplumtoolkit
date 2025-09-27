import { JsPlumbInstance } from "./core";
import { OptimisticEventGenerator } from "../util/event-generator";
import { Extents } from "../util/util";
import { RectangleXY, LineXY, PointXY, Size } from "../../core/util";
import { Vertex } from "../../core/model/graph";
import { AStarObstacle } from "../../core/astar/astar-path-finder";
/**
 * Definition of some element's location and rotation in the viewport.
 * @public
 */
export interface ViewportPosition extends PointXY {
    w: number;
    h: number;
    r: number;
    c: PointXY;
    id: string;
}
/**
 * @internal
 */
export interface ViewportElementBase<E> extends ViewportPosition {
    x2: number;
    y2: number;
    dirty: boolean;
    modelObject?: Vertex;
}
/**
 * @internal
 */
export interface ViewportElement<E> extends ViewportElementBase<E> {
    t: TranslatedViewportElement<E>;
}
/**
 * @internal
 */
export interface TranslatedViewportElementBase<E> extends ViewportElementBase<E> {
    cr: number;
    sr: number;
}
/**
 * @internal
 */
export type TranslatedViewportElement<E> = Omit<TranslatedViewportElementBase<E>, "dirty" | "id">;
type SortedElement = {
    id: string;
    value: number;
    otherBound: number;
};
/**
 * Models the positions of the elements a given jsPlumb instance is tracking. Users of the API should not need to interact directly
 * with a Viewport.
 * @internal
 */
export declare class Viewport<T extends {
    E: unknown;
}> extends OptimisticEventGenerator {
    instance: JsPlumbInstance<T>;
    private _currentTransaction;
    private rtree;
    private _suspended;
    private _boundsDirty;
    constructor(instance: JsPlumbInstance<T>);
    setSuspended(val: boolean): void;
    /**
     * @deprecated Use RectangleXY in future
     */
    getExtents(): Extents;
    _sortedElements: Record<string, Array<SortedElement>>;
    _elementMap: Map<string, ViewportElement<T["E"]>>;
    _transformedElementMap: Map<string, TranslatedViewportElement<T["E"]>>;
    _bounds: Extents;
    private _updateBounds;
    private _recalculateBounds;
    recomputeBounds(): void;
    /**
     * Find all - or just one - viewport element(s) that cover the given point, optionally
     * with a margin around each element.
     * @param x X location to test
     * @param y Y location to test
     * @param margin Optional margin. Provide this if you want to avoid each vertex by some amount.
     * @param greedy If true, the method will exit as soon as it finds one match. In some cases we want to
     * know all the matches and in others we dont.
     * @param ignoreIds
     * @internal
     */
    findVerticesAtPoint(x: number, y: number, margin?: number, greedy?: boolean, ignoreIds?: Array<string>): Array<ViewportElement<any>>;
    /**
     * Returns vertices that intersect the given rectangle, optionally ignoring a set of
     * vertex IDs when performing the calculation. This is used by the astar router.
     * @param rect Rectangle to test
     * @param margin optional margin to add around each vertex when testing for intersection.
     * @param greedy When true, return from the method as soon as a single intersecting vertex is found.
     * @param ignoreIds Optional list of vertex IDs to exclude from the test.
     * @param ignoreBoundaryMatch If true, the rtree search will exclude hits where the search rectangle and the hit only share a boundary.
     * @internal
     */
    findVerticesIntersectingWithRect(rect: RectangleXY, margin: number, greedy: boolean, ignoreIds: Array<string>, ignoreBoundaryMatch: boolean): Array<AStarObstacle>;
    /**
     * Returns whether or not there are vertices that intersect the given rectangle, optionally ignoring a set of
     * vertex IDs when performing the calculation. This is used by the astar router.
     * @param rect Rectangle to test
     * @param margin optional margin to add around each vertex when testing for intersection.
     * @param ignoreIds Optional list of vertex IDs to exclude from the test.
     * @param ignoreBoundaryMatch If true, the rtree search will exclude hits where the search rectangle and the hit only share a boundary.
     * @internal
     */
    hasVerticesIntersectingWithRect(rect: RectangleXY, margin: number, ignoreIds: Array<string>, ignoreBoundaryMatch: boolean): boolean;
    /**
     * @internal
     * @param l
     * @param margin
     * @param ignoreIds
     */
    hasLineOfSight(l: LineXY, margin: number, ignoreIds?: Array<string>): boolean;
    private _finaliseUpdate;
    startTransaction(): void;
    endTransaction(): void;
    updateElements(entries: Array<{
        id: string;
        x: number;
        y: number;
        width: number;
        height: number;
        rotation: number;
        modelObject: Vertex;
    }>): void;
    /**
     * Updates the element with the given id. Any of the provided values may be null, in which case they are ignored (we never overwrite an
     * existing value with null).
     * @param id
     * @param x
     * @param y
     * @param width
     * @param height
     * @param rotation
     * @param doNotRecalculateBounds Defaults to false. For internal use. If true, does not update viewport bounds after updating the element.
     */
    updateElement(id: string, x: number, y: number, width: number, height: number, rotation: number, modelObject: Vertex, doNotRecalculateBounds: boolean): ViewportElement<T["E"]>;
    /**
     * Update the size/offset of the element with the given id, and adjust viewport bounds.
     * @param elId
     * @param doNotRecalculateBounds If true, the viewport's bounds won't be recalculated after the element's size and position has been refreshed.
     */
    refreshElement(elId: string, doNotRecalculateBounds?: boolean): ViewportElement<T["E"]>;
    protected getSize(el: T["E"]): Size;
    protected getOffset(el: T["E"]): PointXY;
    /**
     * Creates an empty entry for an element with the given ID.
     * @param modelObject
     * @param doNotRecalculateBounds If true, the viewport's bounds won't be recalculated after the element has been registered.
     * @param id
     */
    registerElement(id: string, modelObject?: Vertex, doNotRecalculateBounds?: boolean): ViewportElement<T["E"]>;
    /**
     * Rotates the element with the given id, recalculating bounds afterwards.
     * @param id
     * @param rotation
     */
    rotateElement(id: string, rotation: number): ViewportElement<T["E"]>;
    /**
     * Gets the width of the content managed by the viewport, taking any rotated elements into account.
     */
    getBoundsWidth(): number;
    /**
     * Gets the height of the content managed by the viewport, taking any rotated elements into account.
     */
    getBoundsHeight(): number;
    /**
     * Gets the leftmost point of the content managed by the viewport, taking any rotated elements into account.
     */
    getX(): number;
    /**
     * Gets the topmost of the content managed by the viewport, taking any rotated elements into account.
     */
    getY(): number;
    /**
     * Sets the size of the element with the given ID, recalculating bounds.
     * @param id
     * @param w
     * @param h
     */
    setSize(id: string, w: number, h: number): ViewportElement<T["E"]>;
    /**
     * Sets the [x,y] position of the element with the given ID, recalculating bounds.
     * @param id
     * @param x
     * @param y
     */
    setPosition(id: string, x: number, y: number): ViewportElement<T["E"]>;
    /**
     * Clears the internal state of the viewport, removing all elements.
     */
    reset(): void;
    /**
     * Remove the element with the given ID from the viewport.
     * @param id
     */
    remove(id: string): void;
    /**
     * Clear and bulk-load the rtree
     * @internal
     */
    private _repopulateRTree;
    /**
     * Gets the position of the element. This returns both the original position, and also the translated position of the element. Certain internal methods, such as the anchor
     * calculation code, use the unrotated position and then subsequently apply the element's rotation to any calculated positions.
     * Other parts of the codebase - the Toolkit's magnetizer or pan/zoom widget, for instance - are interested in the rotated position.
     * @param id
     */
    getPosition(id: string): ViewportElement<T["E"]>;
    /**
     * Get all elements managed by the Viewport.
     */
    getElements(): Map<string, ViewportElement<T["E"]>>;
    /**
     * Returns whether or not the viewport is empty.
     */
    isEmpty(): boolean;
}
export {};

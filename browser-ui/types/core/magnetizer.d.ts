import { BoundingBox } from "../ui-core/util/util";
import { PointXY, RectangleXY, Size, Grid } from "./util";
/** @internal */
export interface MagnetizerRunOptions<T> {
    /**
     * Optional value for the padding to leave between elements. Defaults to 20 pixels in each axis.
     */
    padding?: PointXY;
    /**
     * Optional origin to use for magnetization process. If not provided, the computed center of the all elements to be magnetized
     * will be used instead.
     */
    origin?: PointXY;
    /**
     * List of elements to magnetize. If not provided, the magnetizer's current element list is used.
     */
    elements?: Record<string, T> | Array<T>;
    /**
     * Optional function used to filter elements from being affected by the magnetizer. They are still taken into account when magnetizing the other elements,
     * unless you set `excludeFocus:true`.
     */
    filter?: FilterFunction<T>;
    /**
     * Number of iterations to run for.  More iterations takes longer but does better magnetizing.
     */
    iterations?: number;
    /**
     * Optional function used to determine which elements to completely exclude from the magnetizer - they are treated as if they do not exist, and
     * other elements may end up positioned intersecting them.
     */
    exclude?: FilterFunction<T>;
    /**
     * Defaults to false. If true, the magnetizer works in reverse: elements are gathered together (without overlapping)
     */
    gather?: boolean;
    /**
     * Optional function used to constrain the movement of elements when the magnetizer is being applied. An example of this in use in the Toolkit is in
     * the label spacer module, in which the magnetizer is used to ensure labels do not overlap, but their movement is limited to travel along the path
     * inscribed by the connector to which they belong.
     */
    constrain?: MagnetizerConstrainFunction;
    /**
     * Optional grid to constrain positioning to.
     */
    grid?: Grid;
    /**
     * Set to true when the magnetizer has already been primed with element list and doesnt need to be told again.
     */
    magnetizerIsAlreadyPrimed?: boolean;
    /**
     * Threshold beyond which the magnetizer will not attempt to track some element back to its original position.
     * in some cases a user might want to push an element using the magnetizer and have the changes stick. Defaults
     * to Infinity.
     */
    trackbackThreshold?: number;
    /**
     * If this is set, the magnetizer will do the opposite with trackback from what it was instructed
     * in the startTracking method.
     */
    invertTrackbackPreference?: boolean;
}
/** @internal */
export interface MagnetizerOptions<T> {
    debug?: boolean;
    /**
     * Optional value for the padding to leave between elements. Defaults to 20 pixels in each axis.
     */
    padding?: PointXY;
    /**
     * List of elements to magnetize. If not provided, the magnetizer's current element list is used.
     */
    elements?: Record<string, T> | Array<T>;
    container?: any;
    getContainerPosition?: (c: any) => PointXY;
    getSize: (el: T) => Size;
    getId: (el: T) => string;
    getPosition: (el: T) => PointXY;
    setPosition: (el: T, p: PointXY) => any;
    /**
     * Optional function used to constrain the movement of elements when the magnetizer is being applied. An example of this in use in the Toolkit is in
     * the label spacer module, in which the magnetizer is used to ensure labels do not overlap, but their movement is limited to travel along the path
     * inscribed by the connector to which they belong.
     */
    constrain?: MagnetizerConstrainFunction;
    /**
     * Optional function used to filter elements from being affected by the magnetizer. They are still taken into account when magnetizing the other elements,
     * unless you set `excludeFocus:true`.
     */
    filter?: FilterFunction<T>;
    /**
     * Optional function used to determine which elements to completely exclude from the magnetizer - they are treated as if they do not exist, and
     * other elements may end up positioned intersecting them.
     */
    exclude?: FilterFunction<T>;
}
export declare function calculateSpacingAdjustment(r1: BoundingBox, r2: BoundingBox): PointXY;
/** @internal */
export type MagnetizerConstrainFunction = (id: string, current: PointXY, delta: PointXY) => PointXY;
export type FilterFunction<T> = (id: string, v: T) => boolean;
type ElementPosition<T> = {
    bounds: RectangleXY;
    id: string;
    element: T;
};
/**
 * Offers a means to apply 'magnetization' to some list of elements, pushing them apart so that they do not overlap. For a given run of the magnetizer there
 * is the concept of a "focus" rectangle. The center of this rectangle is the point from which magnetization occurs, with elements being pushed out radially from this
 * point.  There are a few different scenarios:
 *
 * - execute magnetizer with a given origin, and affect all elements
 * - execute magnetizer on all elements, having first computed the center of them
 * - execute magnetizer using a specific element as the focus
 *
 * @internal
 */
export declare class Magnetizer<T> {
    origin: PointXY;
    elements: Array<T>;
    debug: boolean;
    container: any;
    getContainerPosition: (c: any) => PointXY;
    constrain: MagnetizerConstrainFunction;
    padding: PointXY;
    filter: FilterFunction<T>;
    exclude: FilterFunction<T>;
    currentFocus: string;
    focusElement: {
        id: string;
        bounds: RectangleXY;
    };
    getSize: (el: T) => Size;
    getId: (el: T) => string;
    getPosition: (el: T) => PointXY;
    setPosition: (el: T, p: PointXY) => T;
    positionArray: Array<ElementPosition<T>>;
    positions: Map<string, RectangleXY>;
    originalPositions: Map<string, RectangleXY>;
    _trackedPositions: Map<string, RectangleXY>;
    _trackedMovements: Set<string>;
    _tracking: boolean;
    _trackbackThreshold: number;
    sizes: Map<string, Size>;
    constructor(params: MagnetizerOptions<T>);
    /**
     * Run the magnetizer using the specified origin.
     * @param origin
     * @param options
     */
    executeAtPoint(origin: PointXY, options?: MagnetizerRunOptions<T>): Record<string, {
        original: PointXY;
        current: PointXY;
    }>;
    /**
     * Run the magnetizer using an origin computed to be the center of all elements.
     * @param options
     */
    executeAtCenter(options?: MagnetizerRunOptions<T>): Record<string, {
        original: PointXY;
        current: PointXY;
    }>;
    /**
     * Run the magnetizer with the given element as its focus - the focus element will not be shifted.
     * @param focus
     * @param options
     */
    executeWithFocus(focus: string, options?: MagnetizerRunOptions<T>): Record<string, {
        original: PointXY;
        current: PointXY;
    }>;
    /**
     * Snaps all elements to a grid. Returns a map of element IDs, representing all the elements that were moved.
     * @param grid
     */
    snapToGrid(grid: Grid): Record<string, {
        original: PointXY;
        current: PointXY;
    }>;
    setElements(_els: Array<T>): Magnetizer<T>;
    startTracking(_els: Array<T>, attemptTrackback: boolean, trackbackThreshold: number): Magnetizer<T>;
    stopTracking(): void;
    addElement(el: T, doNotTestForDuplicates?: boolean): this;
    addElements(els: Array<T>, doNotTestForDuplicates?: boolean): this;
    removeElement(el: T): Magnetizer<T>;
    reset(): void;
    private setOrigin;
    private _updatePositions;
    private _computeExtents;
    /**
     * If we're in `trackinq` mode and there are some elements that are not in the position they were
     * in at the start of tracking, attempt to track elements back to their original positions. The approach is
     * to cycle through each moved element one at a time and attempt to track it back to its original position.
     * That operation will either be 1) wholly successful, in which case we remove that element from our
     * Set of elements that have moved and update the stored position, as well as add that element to
     * the map of moved elements; 2) partially successful, in which we case we store the new position and add
     * the element to movedElements, or 3) not successful at all. We run a while loop, inside of which we
     * repeatedly iterate the trackedElements set and try to reposition the items. If we get a run where
     * none of the tracked elements were moved then that's the end of this attempt, and we exit. This approach
     * allows us to not have to worry about the order in which elements were moved from their original
     * position, as we incrementally push them all back.
     * @internal
     * @param _movedElements
     * @param p
     * @param e
     * @param g
     */
    private _runTrackbacks;
    private _run;
    /**
     * Attempt to track the given element back from its current position
     * to its original position. We draw a line from the current center
     * to the original center and divide it into a number of steps of roughly
     * 10 pixels. Then we traverse that center line - from the current position -
     * and check for overlap at each location. As soon as there is overlap we stop,
     * and use the furthest point we managed to get to, updating _movedElements
     * at the same time. If we get all the way to the final position without encountering
     * any obstructions we remove the id from _trackedPositions, as it is now
     * back in its original spot.  Note that we do not start testing for
     * obstructions in the original location - because it would be possible
     * for an element to appear to pass right through other elements. To make
     * the effect natural it has to work in the way that elements cannot traverse
     * back to their original position as long as there is something obstructing the path.
     * @param id
     * @private
     */
    private _attemptTrackBack;
    private _gather;
    private _magnetize;
    private _positionElements;
}
export {};

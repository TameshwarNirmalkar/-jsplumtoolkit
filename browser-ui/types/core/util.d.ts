/**
 * Defines an x/y location.
 * @group UI Model
 */
export interface PointXY {
    /**
     * X location
     */
    x: number;
    /**
     * Y location
     */
    y: number;
}
/**
 * Defines the width and height of some element.
 * @group UI Model
 */
export interface Size {
    w: number;
    h: number;
}
/**
 * Definition of a grid - the width/height of each cell, and, optionally, a threshold value for each axis to use when
 * trying to snap some coordinate to the grid.
 * @group UI Model
 */
export interface Grid extends Size {
    thresholdX?: number;
    thresholdY?: number;
}
/**
 * Defines a line from some point to another.
 * @group UI Model
 */
export type LineXY = [PointXY, PointXY];
/**
 * Defines a rectangle, with x/y and width/height
 * @group UI Model
 */
export type RectangleXY = {
    x: number;
    y: number;
    w: number;
    h: number;
    center?: PointXY;
};
/**
 * gets the midpoints of the four sides of the given rectangle
 * @param r
 * @internal
 */
export declare function getRectangleMidpoints(r: RectangleXY): Array<PointXY>;
/**
 * Gets the closest face midpoint from the given rectangle to the given point.
 * @internal
 */
export declare function getClosestMidpoint(fromPoint: PointXY, r: RectangleXY): PointXY;
/**
 * @internal
 * @param inObj
 * @param path
 * @param value
 */
export declare function data(inObj: Record<string, any>, path: string, value?: any): any;
/**
 * Partitions a list into two lists - one for which the supplied partitioner returns true (the `left` list), and the other, the
 * `right` list, for which the supplied partitioner does not return true.
 * @param l List to partition
 * @param partitioner Function to use to partition the list.
 * @internal
 */
export declare function partition<T, A extends T, B extends T>(l: ArrayLike<T>, partitioner: (candidate: T) => boolean): {
    left: Array<A>;
    right: Array<B>;
};
/**
 * Filters out empty or null values from the given list of strings
 * @internal
 */
export declare function filterEmpty(l: Array<string>): Array<string>;
/**
 * Runs the given function for each value in the array that is not null and has a non-zero length.
 * @internal
 */
export declare function eachNotEmpty(strings: Array<string>, fn: (idx: number, s: string) => any): void;
/**
 *
 * @internal
 */
export type ClosestPointCandidate<T extends PointXY> = {
    p: T;
    idx: number;
    distance: number;
};
/**
 * Find the closest point out of `locations` to the given point on the given constraining rectangle.
 * @param pos An x,y location in pixel values
 * @param constrainRect Width/height of the bounding box, in pixels
 * @param locations A list of x/y logical locations, whose values are proportional lengths (anchor format).
 * @internal
 */
export declare function findClosestPoint<T extends PointXY>(pos: PointXY, constrainRect: Size, locations: Array<T>): ClosestPointCandidate<T>;
/**
 * Get, or insert then get, a value from the map.
 * @param map Map to get the value from.
 * @param key Key of the value to retrieve
 * @param valueGenerator Method used to generate a value for the key if it is not currently in the map.
 * @internal
 */
export declare function getsert<K, V>(map: Map<K, V>, key: K, valueGenerator: () => V): V;
/**
 * Get, or insert then get, a value from the record.
 * @param map Record to get the value from.
 * @param key Key of the value to retrieve
 * @param valueGenerator Method used to generate a value for the key if it is not currently in the record.
 * @internal
 */
export declare function recordGetsert<V>(map: Record<string, V>, key: string, valueGenerator: () => V): V;
/**
 * Returns true if the given `object` can be considered to be an instance of the class `cls`.  This is done by
 * testing the prototype chain of the object and checking at each level to see if the prototype is an instance of the given class.
 * @param object Object to test
 * @param cls Class to test for.
 * @internal
 */
export declare function isAssignableFrom(object: any, cls: any): boolean;
/**
 * Inserts the given value into the given array at a sorted location.
 * @param value Value to insert
 * @param array Array to insert into
 * @param comparator Function to use when determining sort order.
 * @param sortDescending Defaults to false; if true, the insertion is sorted in reverse order.
 * @internal
 */
export declare function insertSorted<T>(value: T, array: Array<T>, comparator: (v1: T, v2: T) => number, sortDescending?: boolean): void;
/**
 *
 * @internal
 */
export declare class PriorityQueue<T> {
    private sorter;
    stack: Array<T>;
    get length(): number;
    constructor(sorter: (a: T, b: T) => number, ...entries: Array<T>);
    add(node: T): void;
    update(node: T): void;
    pop(): T;
    peek(): T;
    clear(): void;
}
/**
 * find the intersection point of the two lines, which are treated as being of
 * unlimited length, ie an intersection point is always returned even if they do
 * not actually meet: their projections meet at the point this method returns.
 * @param l1
 * @param l2
 * @internal
 */
export declare function intersectionOfProjectedLines(l1: LineXY, l2: LineXY): PointXY;

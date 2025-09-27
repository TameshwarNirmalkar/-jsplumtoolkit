import { Grid, LineXY, PointXY, RectangleXY } from "../../core/util";
/**
 * @internal
 * @group Geometry Functions
 */
export type Quadrant = 1 | 2 | 3 | 4;
/**
 * Definition of 2 PI
 * @internal
 */
export declare const TWO_PI: number;
/**
 * Adds the x and y values of the two points and returns a new point.
 * @param p1
 * @param p2
 * @internal
 * @group Geometry Functions
 */
export declare function add(p1: PointXY, p2: PointXY): PointXY;
/**
 * Subtracts p2 from p1, returning a new point.
 * @param p1
 * @param p2
 * @returns a new Point, with p2 subtracted from p1.
 * @internal
 * @group Geometry Functions
 */
export declare function subtract(p1: PointXY, p2: PointXY): PointXY;
/**
 * Calculates the gradient of a line between the two points.
 * @param p1 First point in the line
 * @param p2 Second point in the line
 * @returns The gradient of a line between the two points.
 * @internal
 * @group Geometry Functions
 */
export declare function gradient(p1: PointXY, p2: PointXY): number;
/**
 * Calculates the gradient of a normal to a line between the two points.
 * @param p1 First point in the line
 * @param p2 Second point in the line
 * @returns The gradient of a normal to a line between the two points.
 * @internal
 * @group Geometry Functions
 */
export declare function normal(p1: PointXY, p2: PointXY): number;
/**
 * Calculates the length of a line between the two points.
 * @param p1 First point in the line
 * @param p2 Second point in the line
 * @returns The length of a line between the two points.
 * @internal
 */
export declare function lineLength(p1: PointXY, p2: PointXY): number;
/**
 * Calculates the quadrant in which the angle between the two points lies.
 * @param p1 First point in the line
 * @param p2 Second point in the line
 * @returns The quadrant - 1 for upper right, 2 for lower right, 3 for lower left, 4 for upper left.
 * @internal
 * @group Geometry Functions
 */
export declare function quadrant(p1: PointXY, p2: PointXY): Quadrant;
/**
 * Calculates the angle between the two points.
 * @param p1 First point
 * @param p2 Second point
 * @returns The angle between the two points.
 * @internal
 * @group Geometry Functions
 */
export declare function theta(p1: PointXY, p2: PointXY): number;
/**
 * Calculates whether or not the two rectangles intersect.
 * @param r1 First rectangle
 * @param r2 Second rectangle
 * @returns True if the rectangles intersect, false otherwise.
 * @internal
 * @group Geometry Functions
 */
export declare function intersects(r1: RectangleXY, r2: RectangleXY): boolean;
/**
 * Trim decimal points from a number. Defaults to 3 decimal points.
 * @param n
 * @param digits
 * @internal
 * @group Geometry Functions
 */
export declare function fixPrecision(n: number, digits?: number): number;
/**
 * Compute the intersection of the two lines.
 * @param l1
 * @param l2
 * @returns A point if an intersection found, null otherwise.
 * @internal
 * @group Geometry Functions
 */
export declare function lineIntersection(l1: LineXY, l2: LineXY): PointXY | null;
/**
 * Finds all points where the given line intersects the given rectangle.
 * @param line
 * @param r
 * @returns An array of intersection points. If there are no intersection points the array will be empty, but never null.
 * @internal
 * @group Geometry Functions
 */
export declare function lineRectangleIntersection(line: LineXY, r: RectangleXY): Array<PointXY>;
/**
 * Returns true if the given line intersects with one or more faces of the given rectangle.
 * @param line
 * @param r
 * @internal
 * @group Geometry Functions
 */
export declare function lineIntersectsRectangle(line: LineXY, r: RectangleXY): boolean;
/**
 * Returns true if the given line is either entirely within the given rectangle, or it intersects one of the faces of
 * the given rectangle.
 * @param line
 * @param r
 * @internal
 * @group Geometry Functions
 */
export declare function lineIntersectsOrIsEnclosedByRectangle(line: LineXY, r: RectangleXY): boolean;
/**
 * Calculates whether or not r2 is completely enclosed by r1.
 * @param r1 First rectangle
 * @param r2 Second rectangle
 * @param [allowSharedEdges=false] If true, the concept of enclosure allows for one or more edges to be shared by the two rectangles.
 * @returns True if r1 encloses r2, false otherwise.
 * @internal
 * @group Geometry Functions
 */
export declare function encloses(r1: RectangleXY, r2: RectangleXY, allowSharedEdges?: boolean): boolean;
/**
 * Returns true if the given rectangle contains the given point.
 * @param r
 * @param p
 * @param lax If true, the method will return true of the point lies on the rectangle border, otherwise the method will return false if the point lies on the border.
 * @internal
 * @group Geometry Functions
 */
export declare function containsPoint(r: RectangleXY, p: PointXY, lax: boolean): boolean;
/**
 * Calculates a point on the line from `fromPoint` to `toPoint` that is `distance` units along the length of the line.
 * @param fromPoint First point
 * @param toPoint Second point
 * @param distance Distance along the length that the point should be located.
 * @returns Point on the line, in the form `{ x:..., y:... }`.
 * @internal
 * @group Geometry Functions
 */
export declare function pointOnLine(fromPoint: PointXY, toPoint: PointXY, distance: number): PointXY;
/**
 * Calculates a line of length `length` that is perpendicular to the line from `fromPoint` to `toPoint` and passes through `toPoint`.
 * @param fromPoint First point
 * @param toPoint Second point
 * @param length Length of the line to generate
 * @returns Perpendicular line of the required length.
 * @internal
 * @group Geometry Functions
 */
export declare function perpendicularLineTo(fromPoint: PointXY, toPoint: PointXY, length: number): LineXY;
/**
 * Snap the given x,y to a point on the grid defined by gridX and gridY, using the given thresholds to calculate proximity to the grid.
 * @param pos Position to transform
 * @param grid Definition of the grid
 * @param thresholdX Defines how close to a grid line in the x axis a value must be in order to be snapped to it.
 * @param thresholdY Defines how close to a grid line in the y axis a value must be in order to be snapped to it.
 * @returns The point to which the position was snapped, given the constraints of the grid.
 * @internal
 * @group Geometry Functions
 */
export declare function snapToGrid(pos: PointXY, grid: Grid, thresholdX?: number, thresholdY?: number): PointXY;
/**
 * Compute the point at which the two lines intersect. The lines are expected to be parallel and either vertical or horizontal.
 * The method will return null if there is no intersection. If you supply lines that are not horizontal or vertical the results
 * of this method are indeterminate.
 * @internal
 * @group Geometry Functions
 * @param line1Point1
 * @param line1Point2
 * @param line2Point1
 * @param line2Point2
 * @param allowPointOverlap If true, the method will test for the case that the two lines share a single point, and return a line consisting of that point repeated.
 */
export declare function linesIntersection(line1Point1: number, line1Point2: number, line2Point1: number, line2Point2: number, allowPointOverlap?: boolean): {
    point1: number;
    point2: number;
};
/**
 * Returns whether or not the two given lines, which are expected to be parallel, overlap by an amount not less than `threshold`,
 * which defaults to zero. If you supply lines that are not horizontal or vertical the results of this method are indeterminate.
 * @param line1Point1
 * @param line1Point2
 * @param line2Point1
 * @param line2Point2
 * @param threshold
 * @internal
 * @group Geometry Functions
 */
export declare function linesOverlap(line1Point1: number, line1Point2: number, line2Point1: number, line2Point2: number, threshold?: number): boolean;
/**
 * Expands the given rectangle by the given amount in each axis.
 * @param r
 * @param deltaX
 * @param deltaY
 * @internal
 * @group Geometry Functions
 */
export declare function expandRectangle<T extends RectangleXY>(r: RectangleXY, deltaX: number, deltaY: number): T;
/**
 * Generates a line that is parallel to the given line, at the given distance
 * away (where distance is applied perpendicular to the line)
 * @param l
 * @param distance
 * @internal
 * @group Geometry Functions
 */
export declare function parallelLineTo(l: LineXY, distance: number): LineXY;
/**
 * Generates two lines that are parallel to the given line, at the given distance
 * away (where distance is applied perpendicular to the line), one on either side of the line.
 * @param l
 * @param distance
 * @internal
 * @group Geometry Functions
 */
export declare function parallelLinesTo(l: LineXY, distance: number): [LineXY, LineXY];
/**
 * Compute the manhattan distance between the two points.
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @internal
 * @group Geometry Functions
 */
export declare const manhattanDistance: (x1: number, y1: number, x2: number, y2: number) => number;
/**
 * Compute the euclidean (ie straight line) distance between the two points
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @internal
 * @group Geometry Functions
 */
export declare const euclideanDistance: (x1: number, y1: number, x2: number, y2: number) => number;
/**
 * Compute the Chebyshev distance between the two points.
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @internal
 * @group Geometry Functions
 */
export declare const chebyshevDistance: (x1: number, y1: number, x2: number, y2: number) => number;
/**
 * Compute the Octile distance between the two points
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @internal
 * @group Geometry Functions
 */
export declare const octileDistance: (x1: number, y1: number, x2: number, y2: number) => number;

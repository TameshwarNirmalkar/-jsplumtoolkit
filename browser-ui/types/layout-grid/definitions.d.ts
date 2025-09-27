import { LayoutParameters } from "../core/layout/abstract-layout";
import { PointXY } from "../core/util";
/**
 * GridLayout type. Don't use this in ES6. Use `GridLayout.type`.
 * @internal
 */
export declare const LAYOUT_TYPE_GRID = "Grid";
/**
 * Specialised instance of the GridLayout where `orientation` is set to "column" and the number of columns is fixed to 1.
 * @internal
 */
export declare const LAYOUT_TYPE_COLUMN = "Column";
/**
 * Specialised instance of the GridLayout where `orientation` is set to "row" and the number of rows is fixed to 1.
 * @internal
 */
export declare const LAYOUT_TYPE_ROW = "Row";
/**
 * Options for grid layout orientation.
 * @see GridLayoutParameters
 * @group Layouts
 * @category Grid
 */
export declare enum GridLayoutOrientations {
    row = "row",
    column = "column"
}
/**
 * Grid layout orientation
 * @see {@link GridLayoutParameters}
 * @group Layouts
 * @category Grid
 */
export type GridLayoutOrientation = keyof typeof GridLayoutOrientations;
/**
 * Possible values for grid layout vertical alignment
 * @see {@link GridLayoutParameters}
 * @group Layouts
 * @category Grid
 */
export declare enum GridLayoutVerticalAlignments {
    top = "top",
    bottom = "bottom",
    center = "center"
}
/**
 * Possible values for grid layout horizontal alignment
 * @see {@link GridLayoutParameters}
 * @group Layouts
 * @category Grid
 */
export declare enum GridLayoutHorizontalAlignments {
    left = "left",
    right = "right",
    center = "center"
}
/**
 * Vertical alignment for cells in grid layout.
 * @group Layouts
 * @category Grid
 * @see {@link GridLayoutParameters}
 */
export type GridLayoutVerticalAlignment = keyof typeof GridLayoutVerticalAlignments;
/**
 * Horizontal alignment for cells in grid layout.
 * @group Layouts
 * @category Grid
 * @see {@link GridLayoutParameters}
 */
export type GridLayoutHorizontalAlignment = keyof typeof GridLayoutHorizontalAlignments;
/**
 * Options for the GridLayout.
 * @group Layouts
 * @category Grid
 */
export interface GridLayoutParameters extends LayoutParameters {
    /**
     * Whether to lay out items row first or column first. Additionally, this
     * setting will determine where any extra items are placed if the dataset does
     * not conform to a grid of equal width and height
     */
    orientation?: GridLayoutOrientation;
    /**
     * Optional fixed number of rows.  By default this is set to -1 - meaning not fixed - which will result in the layout
     * making its best effort at drawing a grid of equal width and height.
     */
    rows?: number;
    /**
     * Optional fixed number of columns.  By default this is set to -1 - meaning not fixed - which will result in the layout
     * making its best effort at drawing a grid of equal width and height
     */
    columns?: number;
    /**
     * Optional alignment for vertical placement in cells. Defaults to center.
     */
    verticalAlignment?: GridLayoutVerticalAlignment;
    /**
     * Optional alignment for horizontal placement in cells. Defaults to center.
     */
    horizontalAlignment?: GridLayoutHorizontalAlignment;
    /**
     * Optional padding to put around the elements. Defaults to 30 pixels in each axis.
     */
    padding?: PointXY;
}

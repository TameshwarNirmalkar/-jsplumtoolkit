/**
 * Definition of a connector's color, width and outline.
 * @public
 */
export interface PaintStyle {
    /**
     * The color to use to stroke the SVG path.
     */
    stroke?: string;
    /**
     * For overlays and endpoints, the color to use to fill the SVG shape
     */
    fill?: string;
    /**
     * The width of the path.
     */
    strokeWidth?: number;
    /**
     * The color to use for path outline.
     */
    outlineStroke?: string;
    /**
     * The width of the outline. The value here should indicate how much of an outline you
     * want on each side of the path, _not_ the total width of the outline.
     */
    outlineWidth?: number;
    /**
     * Dash style for the path, in the format discussed here https://developer.mozilla.org/en-US/docs/Web/CSS/stroke-dasharray.
     */
    dashstyle?: string;
}

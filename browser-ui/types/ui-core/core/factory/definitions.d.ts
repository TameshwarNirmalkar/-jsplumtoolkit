import { Rotations } from "../../util/util";
import { Endpoint } from "../endpoint/endpoint";
import { Connection } from "../connector/connection-impl";
import { PointXY, Size } from "../../../core/util";
export type AnchorOrientationHint = -1 | 0 | 1;
export type Orientation = [AnchorOrientationHint, AnchorOrientationHint];
export declare const FACE_TOP = "top";
export declare const FACE_LEFT = "left";
export declare const FACE_RIGHT = "right";
export declare const FACE_BOTTOM = "bottom";
export type Face = typeof FACE_TOP | typeof FACE_LEFT | typeof FACE_RIGHT | typeof FACE_BOTTOM;
export declare const faceOrientations: {
    top: {
        x: number;
        y: number;
    };
    bottom: {
        x: number;
        y: number;
    };
    right: {
        x: number;
        y: number;
    };
    left: {
        x: number;
        y: number;
    };
};
export type Axis = [Face, Face];
export declare const X_AXIS_FACES: Axis;
export declare const Y_AXIS_FACES: Axis;
/**
 * for each face, what are the two faces that are orthogonal to it?
 * @internal
 */
export declare const ORTHOGONAL_FACES: Record<Face, [Face, Face]>;
/**
 * for each face, what is the face opposite?
 * @internal
 */
export declare const OPPOSITE_FACES: Record<Face, Face>;
/**
 * @internal
 */
export type AnchorComputeParams = {
    xy?: PointXY;
    wh?: Size;
    txy?: PointXY;
    twh?: Size;
    element: Endpoint<any>;
    timestamp?: string;
    index?: number;
    tElement?: Endpoint<any>;
    connection?: Connection<any>;
    elementId?: string;
    otherElementId?: string;
    rotation?: Rotations;
    tRotation?: Rotations;
    otherAnchor?: LightweightAnchor;
};
/**
 * @internal
 */
export interface AnchorRecord {
    x: number;
    y: number;
    ox: AnchorOrientationHint;
    oy: AnchorOrientationHint;
    offx: number;
    offy: number;
    iox: AnchorOrientationHint;
    ioy: AnchorOrientationHint;
    cls: string;
}
/**
 * @internal
 */
export interface ComputedPosition {
    curX: number;
    curY: number;
    ox: AnchorOrientationHint;
    oy: AnchorOrientationHint;
    x: number;
    y: number;
}
export interface LightweightAnchor {
    locations: Array<AnchorRecord>;
    currentLocation: number;
    locked: boolean;
    id: string;
    cssClass: string;
    isContinuous: boolean;
    isFloating: boolean;
    isDynamic: boolean;
    timestamp: string;
    type: string;
    computedPosition?: ComputedPosition;
}
export interface LightweightPerimeterAnchor extends LightweightAnchor {
    shape: PerimeterAnchorShapes;
}
export interface LightweightContinuousAnchor extends LightweightAnchor {
    faces: Array<Face>;
    lockedFace: Face;
    isContinuous: true;
    isDynamic: false;
    isGeometric: false;
    currentFace: Face;
    lockedAxis: Axis;
    clockwise: boolean;
}
/**
 * Base options for all anchors.
 * @group Anchors
 */
export interface AnchorOptions extends Record<string, any> {
    /**
     * Optional css class that will be applied to any DOM element for an endpoint using this anchor.
     */
    cssClass?: string;
}
/**
 * Supported shapes for a Perimeter anchor.
 * @group Anchors
 * @category Perimeter
 */
export declare enum PerimeterAnchorShapes {
    Circle = "Circle",
    Ellipse = "Ellipse",
    Triangle = "Triangle",
    Diamond = "Diamond",
    Rectangle = "Rectangle",
    Square = "Square"
}
/**
 * Constructor options for a Perimeter Anchor.
 * @group Anchors
 * @category Perimeter
 */
export interface PerimeterAnchorOptions extends AnchorOptions {
    shape: keyof PerimeterAnchorShapes;
    rotation?: number;
    anchorCount?: number;
}
/**
 * Defines the current location that an anchor is placed at.
 * @internal
 */
export type AnchorPlacement = {
    curX: number;
    curY: number;
    x: number;
    y: number;
    ox: AnchorOrientationHint;
    oy: AnchorOrientationHint;
};
/**
 * Default anchor locations.
 * @group Anchors
 */
export declare enum AnchorLocations {
    Assign = "Assign",
    /**
     * Chooses from Top, Left, Bottom or Right, depending on which is closest to the anchor at the other end of the connection.
     */
    AutoDefault = "AutoDefault",
    /**
     * Bottom middle of the element.
     */
    Bottom = "Bottom",
    /**
     * Bottom left corner of the element.
     */
    BottomLeft = "BottomLeft",
    /**
     * Bottom right corner of the element.
     */
    BottomRight = "BottomRight",
    /**
     * Center of the element.
     */
    Center = "Center",
    /**
     * Assigns a separate anchor point for each endpoint, choosing whichever face is closest to the element at the other end of each connection.
     */
    Continuous = "Continuous",
    /**
     * As with Continuous, but only use the bottom face.
     */
    ContinuousBottom = "ContinuousBottom",
    /**
     * As with Continuous, but only use the left face.
     */
    ContinuousLeft = "ContinuousLeft",
    /**
     * As with Continuous, but only use the right face.
     */
    ContinuousRight = "ContinuousRight",
    /**
     * As with Continuous, but only use the top face.
     */
    ContinuousTop = "ContinuousTop",
    /**
     * As with Continuous, but only use the left and right faces.
     */
    ContinuousLeftRight = "ContinuousLeftRight",
    /**
     * As with Continuous, but only use the top and bottom faces.
     */
    ContinuousTopBottom = "ContinuousTopBottom",
    /**
     * Center of the left edge of the element.
     */
    Left = "Left",
    /**
     * Tracks the perimeter of some shape.
     */
    Perimeter = "Perimeter",
    /**
     * Center of the right edge of the element.
     */
    Right = "Right",
    /**
     * Center of the top edge of the element.
     */
    Top = "Top",
    /**
     * Top left corner of the element.
     */
    TopLeft = "TopLeft",
    /**
     * Top right corner of the element.
     */
    TopRight = "TopRight"
}
/**
 * List of entries in the AnchorLocations enum
 * @group Anchors
 */
export type AnchorId = keyof typeof AnchorLocations;
/**
 * An anchor spec in the form `{type:..., options:{ ... }}`
 * @group Anchors
 */
export type FullAnchorSpec = {
    type: AnchorId;
    options: AnchorOptions;
};
/**
 * An anchor spec in the form [ x, y, ox, oy ]
 * @group Anchors
 */
export type ArrayAnchorSpec = [number, number, AnchorOrientationHint, AnchorOrientationHint, number?, number?];
/**
 * Models the specification of a single anchor.
 * @group Anchors
 */
export type SingleAnchorSpec = AnchorId | FullAnchorSpec | ArrayAnchorSpec;
/**
 * Models the specification of anchor - which may be a SingleAnchorSpec, or an array of SingleAnchorSpec objects.
 * @group Anchors
 */
export type AnchorSpec = SingleAnchorSpec | Array<SingleAnchorSpec>;

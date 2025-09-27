import { Connector, ConnectorOptions, Geometry } from "../common/connector";
import { StraightConnectorGeometry, StraightConnectorSegment } from "../connector-segmented/segmented-connector";
import { OrthogonalAxis } from "../../core/constants";
/**
 * @internal
 */
export declare const ORIENTATION_PERPENDICULAR = "perpendicular";
/**
 * @internal
 */
export declare const ORIENTATION_ORTHOGONAL = "orthogonal";
/**
 * @internal
 */
export declare const ORIENTATION_OPPOSITE = "opposite";
/**
 * @internal
 */
export type Direction = -1 | 1;
/**
 * TODO just use one type in VJS. The `o` field may be null if the segment is not orthogonal.
 * @internal
 */
export interface OrthogonalSegment extends StraightConnectorSegment {
    o: OrthogonalAxis;
}
/**
 * @internal
 */
export type SegmentContext = {
    segment: OrthogonalSegment;
    prev?: OrthogonalSegment;
    next?: OrthogonalSegment;
    index: number;
    axis: OrthogonalAxis;
    left?: [OrthogonalSegment, number];
    right?: [OrthogonalSegment, number];
};
/**
 * @internal
 */
export type SegmentMoveResult = {
    ctx: SegmentContext;
    segments: Array<OrthogonalSegment>;
    index: number;
};
/**
 * Options for an orthogonal connector.
 * @group Connectors
 * @category Orthogonal
 */
export interface OrthogonalConnectorOptions extends ConnectorOptions {
    /**
     * The point to use as the halfway point between the source and target. Defaults to 0.5.
     */
    midpoint?: number;
    /**
     * Defaults to true, meaning always draw a stub of the desired length, even when the source and target elements are very close together.
     */
    alwaysRespectStubs?: boolean;
    /**
     * Optional curvature of the corners in the connector. Defaults to 0.
     */
    cornerRadius?: number;
    /**
     * For a loopback connection, the size of the loop.
     */
    loopbackRadius?: number;
    /**
     * If true, and a cornerRadius is set, the lines are drawn in such a way that they look slightly hand drawn. This
     * effect was something we stumbled across, ie. a mistake, but it was charming in its own way so we decided to leave it in as
     * an option.
     */
    slightlyWonky?: boolean;
    /**
     * Defaults to false. Use this flag if you are migrating from 2.x to 5.x and you have connector data stored in the 2.x
     * format that you wish to load.
     */
    supportLegacyConnectorData?: boolean;
    /**
     * Whether or not to avoid vertices during path edits and, when using legacy recalc mode, when dragging vertices connected to an edited path. Defaults to true.
     * @deprecated From 7.x onwards this flag will move from here to the orthogonal editor, as it will only apply when a user is making path edits with the mouse.
     */
    vertexAvoidance?: boolean;
}
/**
 * The format used internally to store an orthogonal connector's geometry.
 * @internal
 */
export interface InternalOrthogonalConnectorGeometry extends Geometry {
    segments: Array<OrthogonalSegment>;
    quadrant?: number;
}
/**
 * The format used to load/export orthogonal connector geometry
 * @public
 */
export interface OrthogonalConnectorGeometry extends StraightConnectorGeometry {
}
/**
 * Defines the Orthogonal connector type. Use `OrthogonalConnector.type` in preference to `CONNECTOR_TYPE_ORTHOGONAL` to avoid tree shaking issues.
 * @internal
 */
export declare const CONNECTOR_TYPE_ORTHOGONAL = "Orthogonal";
/**
 * A smooth connector with bezier smoothing.
 * @internal
 */
export declare const CONNECTOR_TYPE_SMOOTH = "Smooth";
/**
 * Constant identifying the default stub length to use for orthogonal stubs
 * @group Connectors
 * @category Orthogonal
 */
export declare const DEFAULT_ORTHOGONAL_STUB = 30;
/**
 * An Orthogonal connector.
 * @internal
 */
export interface IOrthogonalConnector extends Connector {
    midpoint: number;
    alwaysRespectStubs: boolean;
    lastx: number;
    lasty: number;
    lastOrientation: number;
    cornerRadius: number;
    loopbackRadius: number;
    isLoopbackCurrently: boolean;
    geometry: InternalOrthogonalConnectorGeometry;
    slightlyWonky: boolean;
    supportLegacyConnectorData: boolean;
    segments: Array<OrthogonalSegment>;
    vertexAvoidance: boolean;
}

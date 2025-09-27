import { Segment } from "./abstract-segment";
import { PaintGeometry } from "../core/connector/abstract-connector";
import { Extents } from "../util/util";
import { AnchorPlacement } from "../core/factory/definitions";
import { PATH_CONSTRAIN_DIAGONAL, PATH_CONSTRAIN_MANHATTAN, PATH_CONSTRAIN_METRO, PATH_CONSTRAIN_NONE, PATH_CONSTRAIN_ORTHOGONAL } from "../../core/constants";
/**
 * Common options for connectors.
 * @group Connectors
 * @category Definitions
 */
export interface ConnectorOptions extends Record<string, any> {
    /**
     * Stub defines a number of pixels that the connector travels away from its element before the connector's actual path begins.
     */
    stub?: number;
    /**
     * Defines a number of pixels between the end of the connector and its anchor point. Defaults to zero.
     */
    gap?: number;
    /**
     * Optional class to set on the element used to render the connector.
     */
    cssClass?: string;
    /**
     * Optional class to set on the element used to render the connector when the mouse is hovering over the connector.
     */
    hoverClass?: string;
}
/**
 * Alias for the use case that a Connector is referenced just by its `type`.
 * @group Connectors
 * @category Definitions
 */
export type ConnectorId = string;
/**
 * Connector spec in the form `{type:.., options:{.. }}`
 * @group Connectors
 * @category Definitions
 */
export type ConnectorWithOptions = {
    type: ConnectorId;
    options: any;
};
/**
 * Specification of a connector - either the type id of some Connector, or a type+options object.
 * @group Connectors
 * @category Definitions
 */
export type ConnectorSpec = ConnectorId | ConnectorWithOptions;
/**
 * Used internally by connectors.
 * @internal
 */
export type PaintAxis = "y" | "x";
/**
 * High level definition of a Connector.
 * @group Connectors
 * @category Definitions
 */
export interface Connector {
    /**
     * The connector's type.
     */
    type: string;
    typeDescriptor: string;
    idPrefix: string;
    geometry: Geometry;
    edited: boolean;
    stub: number | number[];
    sourceStub: number;
    targetStub: number;
    typeId: string;
    gap: number;
    sourceGap: number;
    targetGap: number;
    _internalSegments: Array<Segment>;
    totalLength: number;
    segmentProportions: Array<[number, number]>;
    segmentProportionalLengths: Array<number>;
    paintInfo: PaintGeometry;
    strokeWidth: number;
    x: number;
    y: number;
    w: number;
    h: number;
    segment: number;
    bounds: Extents;
    cssClass: string;
    hoverClass: string;
}
/**
 * Geometry defines the path along which a connector travels. The internal contents of a Geometry vary widely between connectors.
 * @public
 */
export interface Geometry {
    source: AnchorPlacement;
    target: AnchorPlacement;
}
/**
 * Types of movement constrainment possible for a connector path.
 * @group Connectors
 * @category Definitions
 */
export type ConnectorPathConstrainment = typeof PATH_CONSTRAIN_ORTHOGONAL | typeof PATH_CONSTRAIN_DIAGONAL | typeof PATH_CONSTRAIN_NONE | typeof PATH_CONSTRAIN_MANHATTAN | typeof PATH_CONSTRAIN_METRO;

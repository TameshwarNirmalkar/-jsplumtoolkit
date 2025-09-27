import { EndpointSpec, EndpointStyle } from "../common/endpoint";
import { OverlaySpec } from "../common/overlay";
import { PaintStyle } from "../common/paint-style";
import { ConnectorSpec } from "../common/connector";
import { ConnectionEstablishedParams } from "./callbacks";
import { AnchorSpec } from "./factory/definitions";
import { Size } from "../../core/util";
export interface ListSpec {
    endpoint?: EndpointSpec;
}
/**
 * Default key used to instruct JsPlumb whether or not nested groups are allowed. Defaults to true.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_ALLOW_NESTED_GROUPS = "allowNestedGroups";
/**
 * Default key used to define the default anchor to use on the source and target of connections. You can use the name of an anchor here as a string,
 * or an entry from {@link AnchorLocations}, or an {@link AnchorSpec}.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_ANCHOR = "anchor";
/**
 * Default key used to define the default anchors to use for the source and target of connections. The value you provide for this key should be an array
 * containing the source anchor at index 0 and the target anchor at index 1.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_ANCHORS = "anchors";
/** @internal */
export declare const DEFAULT_KEY_ASTAR_GRID_CELL_SIZE = "astarGridCellSize";
/** @internal */
export declare const DEFAULT_KEY_ASTAR_VERTEX_BORDER = "astarVertexBorder";
/** @internal */
export declare const DEFAULT_KEY_ASTAR_VERTEX_BUFFER = "astarVertexBuffer";
export declare const DEFAULT_KEY_CONNECTION_OVERLAYS = "connectionOverlays";
/**
 * Default key used to instruct the UI whether or not connections should be detachable via mouse/touch events. Defaults to true.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_CONNECTIONS_DETACHABLE = "connectionsDetachable";
/**
 * Default key used to define the default connector to use to represent edges. This may be the name of a connector, or a spec in
 * {@link ConnectorSpec} format.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_CONNECTOR = "connector";
/**
 * Default key used to instruct the UI which color to paint an outline behind each edge. Defaults to transparent. Only
 * relevant when {@link DEFAULT_KEY_PAINT_CONNECTOR_OUTLINE} is set.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_CONNECTOR_OUTLINE_COLOR = "connectorOutlineColor";
/**
 * Default key used to instruct the UI how wide, in pixels, to make the connector outline. Defaults to 10 pixels. Only
 * relevant when {@link DEFAULT_KEY_PAINT_CONNECTOR_OUTLINE} is set.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_CONNECTOR_OUTLINE_WIDTH = "connectorOutlineWidth";
/** @internal */
export declare const DEFAULT_KEY_CONTAINER = "container";
/**
 * Default key used to instruct the UI whether or not to attempt to route edges around vertices. Defaults to false. Only
 * has an effect if you're using a {@link StraightConnector} (which is the default connector).
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_EDGES_AVOID_VERTICES = "edgesAvoidVertices";
export declare const DEFAULT_KEY_ENDPOINT = "endpoint";
export declare const DEFAULT_KEY_ENDPOINTS = "endpoints";
export declare const DEFAULT_KEY_ENDPOINT_STYLE = "endpointStyle";
export declare const DEFAULT_KEY_ENDPOINT_STYLES = "endpointStyles";
export declare const DEFAULT_KEY_ENDPOINT_HOVER_STYLE = "endpointHoverStyle";
export declare const DEFAULT_KEY_ENDPOINT_HOVER_STYLES = "endpointHoverStyles";
export declare const DEFAULT_KEY_HOVER_CLASS = "hoverClass";
export declare const DEFAULT_KEY_HOVER_PAINT_STYLE = "hoverPaintStyle";
export declare const DEFAULT_KEY_LIST_STYLE = "listStyle";
export declare const DEFAULT_KEY_MAX_CONNECTIONS = "maxConnections";
/**
 * Default key used to instruct the UI to paint an outline behind each edge. An edge outline
 * can be helpful for users to be able to click/tap on an edge, as it gives them a larger target area. If this is set the outline is by default
 * transparent, but the color can be overridden either via CSS or with the {@link DEFAULT_KEY_CONNECTOR_OUTLINE_COLOR} key.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_PAINT_CONNECTOR_OUTLINE = "paintConnectorOutline";
export declare const DEFAULT_KEY_PAINT_STYLE = "paintStyle";
/**
 * Default key used to instruct the UI to reattach connections that a user has detached via mouse/touch and dropped in whitespace.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_REATTACH_CONNECTIONS = "reattachConnections";
/**
 * Default key used to define the default scope to use for connections. Scope is used when dragging new edges as a means of determining
 * what can be connected to what. You can override scope in individual port/node definitions.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_SCOPE = "scope";
/**
 * When `useModelForSizes` is set on a Surface, this key can be used to define the default size for nodes.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_NODE_SIZE = "nodeSize";
/**
 * When `useModelForSizes` is set on a Surface, this key can be used to define the default size for groups.
 * @group UI Defaults
 */
export declare const DEFAULT_KEY_GROUP_SIZE = "groupSize";
/** @internal */
export interface UICoreOptions<E> {
    [DEFAULT_KEY_CONTAINER]: E;
    /** @internal */
    connectionEstablished?: (payload: ConnectionEstablishedParams) => void;
}
/**
 * JsPlumb UI default keys.
 * @public
 */
export interface JsPlumbDefaults<E> {
    /**
     * Default Endpoint to use.
     */
    endpoint?: EndpointSpec;
    endpoints?: [EndpointSpec, EndpointSpec];
    anchor?: AnchorSpec;
    anchors?: [AnchorSpec, AnchorSpec];
    paintStyle?: PaintStyle;
    hoverPaintStyle?: PaintStyle;
    paintConnectorOutline?: boolean;
    connectorOutlineWidth?: number;
    connectorOutlineColor?: string;
    endpointStyle?: EndpointStyle;
    endpointHoverStyle?: EndpointStyle;
    endpointStyles?: [EndpointStyle, EndpointStyle];
    endpointHoverStyles?: [EndpointStyle, EndpointStyle];
    connectionsDetachable?: boolean;
    reattachConnections?: boolean;
    connectionOverlays?: Array<OverlaySpec>;
    connector?: ConnectorSpec;
    scope?: string;
    maxConnections?: number;
    hoverClass?: string;
    allowNestedGroups?: boolean;
    nodeSize?: Size;
    groupSize?: Size;
    /**
     * If true, edges will avoid vertices. This only works if you are using the `Straight` connector; the
     * setting will be ignored otherwise. This option is only ever set internally.
     */
    edgesAvoidVertices?: boolean;
    /**
     * Size of each cell in the grid that the AStar routine uses to calculate
     * paths that avoid vertices. This defaults to 10 pixels and is not something
     * you'll really need to change. If you do change it, keep in mind that a) a
     * smaller grid size increases the runtime of the routine, and b) a large grid
     * size will render the UI unusable.
     */
    astarGridCellSize?: number;
    /**
     * Number of cells to pad each vertex with that act as its border: edges will be routed around the border wherever possible. Defaults to 2
     */
    astarVertexBorder?: number;
    /**
     * Number of cells to pad each vertex with that act as its buffer: edges will be routed around the buffer wherever possible.
     * Defaults to 2 - but note this value is added the vertex border, whose default is 2, so the computed
     * default is 4 grid cells.
     */
    astarVertexBuffer?: number;
    discardEdgeEditsOnDrag?: boolean;
}

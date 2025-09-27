import { Surface } from './surface';
import { Edge, Group, Port, Vertex, Node } from "../core/model/graph";
import { Connection } from "../ui-core/core/connector/connection-impl";
import { Geometry } from "../ui-core/common/connector";
import { GroupMemberAddedParams, GroupMemberRemovedParams } from "../core/params";
import { UIGroup } from "../ui-core/core/group/group";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { PointXY } from "../core/util";
/**
 * Parent payload for a `node:removed` or `group:removed` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceVertexRemovedParams {
    el: Element;
    pos: PointXY;
    vertex: Vertex;
}
/**
 * Payload for a `node:removed` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceNodeRemovedParams extends SurfaceVertexRemovedParams {
}
/**
 * Payload for a `group:removed` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupRemovedParams extends SurfaceVertexRemovedParams {
    childrenRemoved: boolean;
    childPositions: Record<string, PointXY>;
    children: Array<Node | Group>;
}
/**
 * Payload for a `port:removed` event from a Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfacePortRemovedParams {
    vertex: Node | Group;
    port: Port;
    portEl: Element;
    vertexEl: Element;
}
/**
 * Payload for a group:resize event from a surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupResizedParams {
    group: Group;
    el: Element;
    w: number;
    h: number;
}
/**
 * Payload for an edge:added event from a surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceEdgeAddedParams {
    /**
     * Source vertex for the new edge
     */
    source: Vertex;
    /**
     * Target vertex for the new edge
     */
    target: Vertex;
    /**
     * Connection representing the edge in the UI
     */
    connection: Connection<BrowserElement>;
    /**
     * The edge that was added
     */
    edge: Edge;
    /**
     * Associated geometry, may be null
     */
    geometry: Geometry;
    /**
     * True if the edge was added via the mouse (or touch events), false if added programmatically
     */
    addedByMouse: boolean;
}
/**
 * Payload for a `node:added` or `group:added` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceVertexAddedParams {
    /**
     * DOM element representing the vertex
     */
    el: BrowserElement;
    /**
     * ID of the vertex that was added
     */
    id: string;
    /**
     * Vertex that was added
     */
    vertex: Node | Group;
    /**
     * Optional position the vertex was added at.
     */
    pos?: PointXY;
}
/**
 * Payload for a `node:added` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceNodeAddedParams extends SurfaceVertexAddedParams {
}
/**
 * Payload for a `group:added` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupAddedParams extends SurfaceVertexAddedParams {
}
/**
 * Payload for a `group:member:added` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupMemberAddedParams extends GroupMemberAddedParams {
    /**
     * DOM element representing the member that was added to the group
     */
    el: Element;
    /**
     * DOM element representing the group
     */
    groupEl: Element;
    /**
     * The group's representation in the UI model.
     */
    uigroup: UIGroup;
}
/**
 * Payload for a `group:member:removed` event from the Surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupMemberRemovedParams extends GroupMemberRemovedParams {
    /**
     * DOM element representing the member that was added to the group
     */
    el: Element;
    /**
     * DOM element representing the group
     */
    groupEl: Element;
    /**
     * Position the member that was removed was located at.
     */
    pos: PointXY;
}
/**
 * Payload for a pan/zoom event from a surface.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfacePanZoomParams {
    /**
     * Current x pan value
     */
    x: number;
    /**
     * Current y pan value
     */
    y: number;
    /**
     * current zoom
     */
    zoom: number;
    /**
     * previous zoom
     */
    oldZoom: number;
    /**
     * Event that caused the pan. May be null.
     */
    event?: Event;
}
/**
 * Payload for the node:move:start event that is fired when a node/group has just begun to be moved.
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceVertexMoveStartParams {
    domEl: Element;
    pos: PointXY;
    elementId: string;
    originalPosition?: PointXY;
    vertex: Node | Group;
}
/**
 * Payload for a group:collapse event from a surface
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupCollapsedParams {
    group: Group;
    uigroup: UIGroup;
    renderer: Surface;
}
/**
 * Payload for a group:expand event from a surface
 * @group Events
 * @category UI Event Payloads
 */
export interface SurfaceGroupExpandedParams extends SurfaceGroupCollapsedParams {
}

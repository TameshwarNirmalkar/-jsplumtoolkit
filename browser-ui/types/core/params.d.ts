import { Group, Node, ObjectData, Port, Edge, Vertex } from "./model/graph";
import { VertexUpdatedReason } from "./toolkit";
import { ToolkitRenderer } from "./renderer";
import { PointXY } from "./util";
export interface NodeAddedParams {
    node: Node;
    eventInfo?: any;
    parentGroup?: Group;
}
export interface PortAddedParams {
    vertex: Node | Group;
    data: ObjectData;
    port: Port;
}
/**
 * Payload for a group member added event in the model.
 * @group Events
 * @category Model Events
 */
export interface GroupMemberAddedParams {
    /**
     * Vertex that was added to the group
     */
    vertex: Node | Group;
    /**
     * Group the vertex was added to
     */
    group: Group;
    /**
     * Optional new location for the vertex that was added
     */
    pos?: PointXY;
    /**
     * If a vertex being added to some group is currently a member of some other group, that group is provided here.
     */
    sourceGroup?: Group;
    /**
     * @internal
     */
    source?: ToolkitRenderer<any>;
    /**
     * Set to true if the vertex is also brand new, not copied from elsewhere in the dataset.
     */
    vertexIsNew?: boolean;
    /**
     * @internal
     */
    payload?: Record<string, any>;
}
/**
 * Payload for a group member removed event in the model
 * @group Events
 * @category Model Events
 */
export interface GroupMemberRemovedParams {
    /**
     * Vertex that was removed from the group
     */
    vertex: Node | Group;
    /**
     * Group the vertex was removed from
     */
    group: Group;
    /**
     * @internal
     */
    source?: ToolkitRenderer<any>;
    /**
     * If the vertex is being moved to some other group, that group is provided here.
     */
    targetGroup?: Group;
}
/**
 * Payload for a group added event in the model
 * @group Events
 * @category Model Events
 */
export interface GroupAddedParams {
    /**
     * Group that was removed
     */
    group: Group;
    /** @internal */
    eventInfo?: any;
    /**
     * If the group is a child of some other group, that group is provided here.
     */
    parentGroup?: Group;
}
/**
 * Payload for a group removed event in the model
 * @group Events
 * @category Model Events
 */
export interface GroupRemovedParams {
    /**
     * Group that was removed
     */
    group: Group;
    /**
     * If true, indicates the group's children were also removed
     */
    removeChildren?: boolean;
    /**
     * If children were removed, this is the list of them
     */
    children: Array<Node | Group>;
    /**
     * If the group was a member of some other group, that group is provided here
     */
    parentGroup?: Group;
    /**
     * Indicates that the group is being removed because some parent group is being removed and is forcing removal of its children.
     */
    parentGroupIsBeingRemoved: boolean;
}
/**
 * Payload for a node removed event in the model
 * @group Events
 * @category Model Events
 */
export interface NodeRemovedParams {
    /**
     * Node that was removed
     */
    node: Node;
    /**
     * List of edges that are being removed as a result of this node's removal.
     */
    edges: Array<Edge>;
    /**
     * If the node was a member of some other group, that group is provided here
     */
    parentGroup?: Group;
    /**
     * Indicates that the node is being removed because some parent group is being removed and is forcing removal of its children.
     */
    parentGroupIsBeingRemoved: boolean;
}
export interface VertexUpdatedParams {
    vertex: Node | Group;
    updates: ObjectData;
    originalData: ObjectData;
    originalId?: string;
    originalPortId?: string;
    reason: VertexUpdatedReason;
    port?: Port;
}
export interface PortRemovedParams {
    vertex: Node | Group;
    port: Port;
    edges: Array<Edge>;
}
export interface PortUpdatedParams {
    vertex: Node | Group;
    port: Port;
    updates: ObjectData;
    originalData: ObjectData;
    originalId: string;
    originalPortId?: string;
}
export interface EdgeAddedParams {
    edge: Edge;
    source?: ToolkitRenderer<any>;
    geometry: any;
    addedByMouse?: boolean;
}
export interface VertexMovedParams<T> {
    el: T;
    vertex: Node | Group;
    pos: PointXY;
    e: Event;
    originalPosition: PointXY;
    type: string;
    renderer: ToolkitRenderer<any>;
}
export interface EdgeUpdatedParams {
    edge: Edge;
    updates: ObjectData;
    originalData: ObjectData;
    reason?: string;
}
export interface RendererAddedParams {
    renderer: ToolkitRenderer<any>;
    id: string;
}
export interface UndoRedoUpdateParams {
    undoCount: number;
    redoCount: number;
}
export interface EdgePathEditedParams {
    renderer: ToolkitRenderer<any>;
    edge: Edge;
    geometry: any;
    originalGeometry: any;
}
export interface EdgePathRestoredParams {
    renderer: ToolkitRenderer<any>;
    edge: Edge;
    geometry: any;
}
export interface EdgeRemovedParams {
    edge: Edge;
    source?: any;
}
export interface EdgeVertexChangedParams {
    old?: Vertex;
    new?: Vertex;
    edge?: Edge;
    success: boolean;
}
export interface EdgeTargetChangedParams extends EdgeVertexChangedParams {
}
export interface EdgeSourceChangedParams extends EdgeVertexChangedParams {
}
export interface EdgeSelectionParams {
    source?: string | Vertex;
    target?: string | Vertex;
    element?: string | Vertex;
    filter?: (e: Edge) => boolean;
}

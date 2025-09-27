import { HierarchyLayout, HierarchyLayoutModelOptions } from "./hierarchy-layout";
import { HierarchyLayoutLayerEntry, VertexEntry, HierarchyLayoutOrdering } from './definitions';
import { Group, Node, Edge, HasIdAndType } from "../core/model/graph";
import { DataSource } from "../core/datasource";
import { VertexSet } from "./vertex-set";
import { Size } from "../core/util";
export declare const EDGE = "edge";
export declare const VERTEX = "vertex";
/**
 * Models a set of vertices that are adjacent to some given vertex.
 * @internal
 */
export type AdjacentVerticesSet = {
    vertices: Array<{
        id: string;
        edges: Set<Edge>;
    }>;
    source: Array<{
        id: string;
        edges: Set<Edge>;
    }>;
    target: Array<{
        id: string;
        edges: Set<Edge>;
    }>;
    filteredEdges: Set<Edge>;
};
/**
 * Underlying model for the hierarchy layout.
 * @internal
 */
export declare class HierarchyLayoutModel {
    instance: DataSource;
    layout: HierarchyLayout;
    private padding;
    /**
     * The main axis of the layout. 0 for horizontal, 1 for vertical, where 'horizontal' means that the layout consists of
     * a set of layers whose vertices are placed in a horizontal row.
     */
    axis: number;
    /**
     * The opposite axis of the layout.
     */
    oAxis: number;
    vertexMap: Record<string, Node | Group>;
    sizes: Record<string, Size>;
    forcedRootNode: any;
    invert: boolean;
    /**
     * list of all vertex entries
     */
    entries: Array<VertexEntry>;
    entryMap: Record<string, HierarchyLayoutLayerEntry>;
    unattachedRootPadding: number;
    assignedVertices: Map<string, number>;
    vertexEntryMap: Map<string, VertexEntry>;
    entryNodes: Array<VertexEntry>;
    entryNodeMap: Map<string, VertexEntry>;
    sets: Array<VertexSet>;
    edgeFilter: (e: Edge) => boolean;
    /**
     * list of nodes the assign layers stage could not retrieve and which should now be ignored by the rest of the process.
     */
    excludedNodes: Record<string, boolean>;
    /**
     * @internal
     */
    _doGetSize: (id: string) => Size;
    /**
     * @internal
     */
    _doSetPosition: (id: string, x: number, y: number, layer: number) => void;
    edgeNodeSize: number;
    /**
     * @internal
     */
    constructor(instance: DataSource, options: HierarchyLayoutModelOptions, layout: HierarchyLayout);
    /**
     * Find the next unplaced node that has no edges where it is a target.
     * @internal
     */
    nextRoot(): Node | Group;
    /**
     * Add another node to the current root layer.
     * @param node
     * @internal
     */
    /**
     * @internal
     */
    getVertex(vertexId: string): any;
    /**
     * @internal
     */
    setRootNode(node: Node): void;
    /**
     * @internal
     */
    getLayer(node: HasIdAndType): number;
    /**
     * @internal
     */
    getLayerForId(id: string): number;
    /**
     * @internal
     */
    getSize(node: HasIdAndType): Size;
    /**
     * Get the given entry's size in the main axis.
     * @param node
     * @internal
     */
    getNodeSizeInMainAxis(node: HasIdAndType): number;
    /**
     * Get the given entry's size in the other axis.
     * @param node
     * @internal
     */
    getNodeSizeInOtherAxis(node: HasIdAndType): number;
    /**
     * @internal
     * @private
     */
    _initialEdgeNodeSize(): Size;
    /**
     * @internal
     */
    adjacentVertices: Record<string, AdjacentVerticesSet>;
    /**
     * @internal
     */
    getSizeInMainAxis(s: Size): number;
    /**
     * @internal
     */
    getSizeInOtherAxis(s: Size): number;
    /**
     * @internal
     */
    getPaddingInMainAxis(): number;
    /**
     * @internal
     */
    getPaddingInOtherAxis(): number;
    /**
     * @internal
     */
    initialize(): void;
    /**
     * @internal
     */
    isEmpty(): boolean;
    /**
     * @internal
     * @param ordering
     * @param layerIndex
     * @param entry
     */
    getAdjacentEntries(ordering: HierarchyLayoutOrdering, layerIndex: number, entry: HierarchyLayoutLayerEntry): Array<[HierarchyLayoutLayerEntry, number]>;
    /**
     * Finds the entries in the layer at `layerIndex` that are connected to the given entry. This is used in the
     * crossing stage and also in the placement stage.
     * @param entries List of entries to look for matches in.
     * @param entry
     * @internal
     */
    getAdjacentEntriesInLayer(entries: Array<HierarchyLayoutLayerEntry>, entry: HierarchyLayoutLayerEntry): Array<{
        entry: HierarchyLayoutLayerEntry;
        index: number;
    }>;
    /**
     * @internal
     * tests if the two entries are connected.
     * @param entry1
     * @param entry2
     */
    areConnected(entry1: HierarchyLayoutLayerEntry, entry2: HierarchyLayoutLayerEntry): boolean;
    /**
     * @internal
     * @param node1Id
     * @param node2Id
     */
    areAdjacent(node1Id: string, node2Id: string): boolean;
    /**
     * @internal
     * @param nodeId
     */
    getAdjacentVertices(nodeId: string): AdjacentVerticesSet;
    /**
     * @internal
     * @param id
     */
    isLeaf(id: string): boolean;
    /**
     * @internal
     * @param e
     * @param i
     * @private
     */
    private _dumpEntry;
    /**
     * @internal
     * @param ordering
     */
    dumpLayers(ordering: HierarchyLayoutOrdering): void;
}

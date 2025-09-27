import { Group, HasIdAndType, Node } from "../core/model/graph";
import { EdgeEntry, HierarchyLayoutLayerEntry, SpanningEdgeNode } from "./definitions";
import { LayerSet } from "./hierarchy-layout";
import { HierarchyLayoutModel } from "./model";
import { Gate, RouterEdge } from "../router/common";
/**
 * One set of vertices and edges in the hierarchy layout.
 * @internal
 */
export declare class VertexSet {
    private model;
    index: number;
    layers: LayerSet;
    regions: Array<any>;
    gateMap: Record<string, Gate>;
    edgeNodes: Array<SpanningEdgeNode>;
    edgeNodeMap: Map<string, SpanningEdgeNode>;
    gates: Array<Gate>;
    edgeRoutingMap: Record<string, RouterEdge>;
    edgeRouting: Array<RouterEdge>;
    readonly edgeEntryMap: Map<string, EdgeEntry>;
    constructor(model: HierarchyLayoutModel, index: number);
    addToLayer(layerIdx: number, node: HasIdAndType, atStart?: boolean): HierarchyLayoutLayerEntry;
    /**
     * Inserts an initial SpanningEdgeNode into some given layer, calculating whether its best to put the
     * edge at the start or at the end of the layer. This method may benefit from some fine tuning.
     * @internal
     */
    insertEdgeNodeInLayer(layerIdx: number, edgeNode: SpanningEdgeNode, atStart?: boolean): EdgeEntry;
    removeFromLayer(layerIdx: number, entry: HierarchyLayoutLayerEntry): void;
    /**
     * @internal
     */
    setPositionById(id: string, x: number, y: number, layer: number): void;
    setPosition(node: Node | Group, x: number, y: number, layer: number): void;
    private _ensureLayer;
    private _$_setPositionAndUpdateLayer;
}

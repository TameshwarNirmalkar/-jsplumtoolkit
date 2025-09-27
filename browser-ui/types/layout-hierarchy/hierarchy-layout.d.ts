import { HierarchyLayoutModel } from "./model";
import { PlacementStageStrategy } from "./placement-stage";
import { AbsoluteBackedLayout } from "../core/layout/absolute-layout";
import { AbstractEdgeTerminus, Edge, HasIdAndType } from "../core/model/graph";
import { InternalLayoutOptions, LayoutLayer } from "../core/layout/abstract-layout";
import { EdgeEntry, FilteredEdgeProcessor, HierarchyLayoutAlignment, HierarchyLayoutParameters, HierarchyLayoutLayerEntry, ResultSet, VertexEntry } from "./definitions";
import { RouterOptions } from "../router/common";
import { DataSource } from "../core/datasource";
import { PointXY, Size } from "../core/util";
/**
 * Returns whether or not the given entry represents an edge.
 * @internal
 * @param entry
 */
export declare function isEdgeNodeEntry(entry: any): entry is EdgeEntry;
/**
 * @internal
 * @param entry
 */
export declare function isVertexNodeEntry(entry: any): entry is VertexEntry;
/**
 * Hierarchy layout type. Don't use this. Use `HierarchyLayout.type`.
 * @internal
 */
export declare const LAYOUT_TYPE_HIERARCHY = "Hierarchy";
/**
 * A new version of a hierarchy layout, which can better handle upstream links and multiple parents. This layout runs in 3 stages -
 *
 * 1. placement of nodes into layers
 * 2. reordering nodes in layers to minimise edge crossing
 * 3. placement of nodes into final layout
 *
 * @group Layouts
 * @category Hierarchy
 */
export declare class HierarchyLayout extends AbsoluteBackedLayout<HierarchyLayoutParameters> {
    /**
     * Defines the HierarchyLayout type.
     */
    static type: string;
    readonly type = "Hierarchy";
    unattachedRootPadding: number;
    axis: number;
    oAxis: number;
    maxIterationsWithoutImprovement: number;
    maxIterations: number;
    invert: boolean;
    respectEdgeDirection: boolean;
    gatherUnattachedRoots: boolean;
    getRootNode: () => AbstractEdgeTerminus;
    rootNode: AbstractEdgeTerminus;
    model: HierarchyLayoutModel;
    /**
     * @internal
     */
    _alignment: HierarchyLayoutAlignment;
    /**
     * @internal
     */
    _placementStrategy: PlacementStageStrategy;
    _generateRouting: boolean;
    /**
     * @internal
     */
    _edgeNodeSize: number;
    edgeFilter: (e: Edge) => boolean;
    filteredEdgeProcessor: FilteredEdgeProcessor;
    resultSets: Array<ResultSet>;
    constructor(params: InternalLayoutOptions<HierarchyLayoutParameters>);
    begin(toolkit: DataSource, parameters: HierarchyLayoutParameters): void;
    defaultMagnetized: boolean;
    canMagnetize(id: string): boolean;
    end(toolkit: DataSource, parameters: HierarchyLayoutParameters, wasMagnetized: boolean): void;
    reset(): void;
    getDefaultParameters(): HierarchyLayoutParameters;
    step(): void;
    setRootNode(node: any): void;
    getRoutingInformation(): Array<RouterOptions>;
}
/**
 * Models a layer in the layout. For internal use.
 * @internal
 */
export interface HierarchyLayoutModelLayer extends LayoutLayer<HierarchyLayoutLayerEntry, HasIdAndType> {
    xmin: number;
    ymin: number;
    xmax: number;
    ymax: number;
}
/**
 * @internal
 */
export type LayerSet = Array<HierarchyLayoutModelLayer>;
/**
 * Options for the underlying model. For internal use.
 * @internal
 */
export interface HierarchyLayoutModelOptions {
    padding: PointXY;
    axis?: number;
    getSize: (id: string) => Size;
    setPosition: (id: string, x: number, y: number) => void;
    rootNode?: any;
    invert?: boolean;
    unattachedRootPadding: number;
    edgeNodeSize: number;
    edgeFilter: (e: Edge) => boolean;
}

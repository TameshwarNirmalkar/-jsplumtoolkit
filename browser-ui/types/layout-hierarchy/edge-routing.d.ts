import { HierarchyLayoutModel } from "./model";
import { GatedPath } from "../router/common";
import { VertexSet } from "./vertex-set";
import { PointXY } from "../core/util";
export declare class EdgeRoutingStage {
    private model;
    private vertexSet;
    private axis;
    private positions;
    _vertexRegions: Record<string, any>;
    constructor(model: HierarchyLayoutModel, vertexSet: VertexSet, axis: number, positions: Map<string, PointXY>);
    execute(): Record<string, GatedPath>;
    /**
     * Adds a gate, first computing the appropriate values
     * based upon the current axis.
     * @param entry
     * @param position
     * @param r1
     * @param r2
     * @param atEndInOtherAxis
     * @private
     */
    private _addGateForAxis;
    private _addGate;
}

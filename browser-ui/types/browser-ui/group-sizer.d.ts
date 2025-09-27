import { Extents } from "../ui-core/util/util";
import { UIGroupDefinition } from "./browser-ui-model";
import { GridProfile } from "./surface-grid-profile";
import { PointXY, Size } from "../core/util";
export declare function computeGroupSize(extents: Extents, groupDef: UIGroupDefinition, allowShrinkFromOrigin: boolean, currentPosition: PointXY, currentWidth: number, currentHeight: number, shrink: boolean, grow: boolean, gridProfile: GridProfile, minSize?: Size): {
    width: number;
    height: number;
    layoutShiftX: number;
    layoutShiftY: number;
};

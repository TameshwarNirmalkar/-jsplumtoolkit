import { ViewportElement } from "../ui-core/core/viewport";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { Extents } from "../ui-core/util/util";
import { UIGroup } from "../ui-core/core/group/group";
import { AbstractLayout } from "../core/layout/abstract-layout";
import { Group, Node } from "../core/model/graph";
import { UIGroupDefinition } from "./browser-ui-model";
import { Surface } from "./surface";
import { PointXY, RectangleXY, Size } from "../core/util";
/**
 * Class set on the SVG element we use to track an elastic group resize.
 * @public
 */
export declare const CLASS_ELASTIC_GROUP_RESIZE = "jtk-surface-elastic-group-resize";
/**
 * @internal
 */
export declare class ElasticGroupManager {
    private surface;
    focusVertex: Node | Group;
    group: Group;
    private groupDef;
    allowShrinkFromOrigin: boolean;
    groupEntry: ViewportElement<BrowserElement>;
    focusPosition: RectangleXY;
    siblingEntries: Array<ViewportElement<BrowserElement>>;
    xMinEntries: Array<RectangleXY>;
    xMaxEntries: Array<RectangleXY>;
    yMinEntries: Array<RectangleXY>;
    yMaxEntries: Array<RectangleXY>;
    uiGroup: UIGroup<BrowserElement>;
    frame: SVGElement;
    layout: AbstractLayout<any>;
    uiGroupContentArea: BrowserElement;
    private alwaysShowFrame;
    _initialExtents: Extents;
    layoutShiftX: number;
    layoutShiftY: number;
    width: number;
    height: number;
    minSize: Size;
    x: number;
    y: number;
    parent: ElasticGroupManager;
    constructor(surface: Surface, focusVertex: Node | Group, group: Group, groupDef: UIGroupDefinition, allowShrinkFromOrigin: boolean);
    /**
     * Sort the child entries in each of the four directions. The head of each array is then the furthest point in the
     * given direction.
     * @internal
     * @private
     */
    _sortEntries(): void;
    /**
     * Sets the position of the current focus, and optionally changes its size, and then recomputes.
     * NOTE: this method expects `pos` to be relative to the focus element's offset parent (whose x/y location
     * is stored in the `groupEntry` member of this class), unless you set `adjustForParent:true`, which is what this
     * class does when it calls a parent instance
     * @internal
     * @param p
     * @param wh
     */
    setFocusPosition(p: PointXY, event?: MouseEvent, wh?: Size, adjustForParent?: boolean): void;
    private _$_recompute;
    getCurrentExtents(): Extents;
    /**
     * @internal
     */
    cleanup(): void;
    /**
     * Get computed values for some group. If the given group is not managed by this manager and there is a parent manager,
     * delegate to the parent. Otherwise return null.
     * @param groupId
     * @internal
     */
    getValues(groupId: string): {
        layoutShiftX: number;
        layoutShiftY: number;
        width: number;
        height: number;
    } | null;
    persist(movedElements?: Record<string, {
        original: PointXY;
        current: PointXY;
    }>, resizedGroups?: Record<string, {
        group: Group;
        originalGroupSize: Size;
        newGroupSize: Size;
    }>): {
        movedElements: Record<string, {
            original: PointXY;
            current: PointXY;
        }>;
        resizedGroups: Record<string, {
            group: Group;
            originalGroupSize: Size;
            newGroupSize: Size;
        }>;
    };
}

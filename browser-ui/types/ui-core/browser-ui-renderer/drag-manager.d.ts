import { BrowserJsPlumbInstance } from "./browser-jsplumb-instance";
import { BeforeStartEventParams, Drag, DragEventParams, DragHandlerOptions, DragStartEventParams, DragStopEventParams, GhostProxyGenerator } from "./collicat";
import { DragSelection } from "./drag-selection";
import { PointXY } from "../../core/util";
export declare const CLASS_DELEGATED_DRAGGABLE = "jtk-delegated-draggable";
export declare const CLASS_DRAGGABLE = "jtk-draggable";
export declare const CLASS_DRAG_CONTAINER = "jtk-drag";
export declare const CLASS_GHOST_PROXY = "jtk-ghost-proxy";
export declare const CLASS_DRAGGED = "jtk-dragged";
/**
 * Assigned to a group element that is a candidate drop target for a node or group that is currently being dragged
 * @group CSS Classes
 * @category Element dragging
 */
export declare const CLASS_VERTEX_DRAG_ACTIVE = "jtk-vertex-drag-active";
/**
 * Assigned to a group element that is the current drop target for a node or group that is being dragged
 * @group CSS Classes
 * @category Element dragging
 */
export declare const CLASS_VERTEX_DRAG_HOVER = "jtk-vertex-drag-hover";
/**
 * Assigned to a group element when one of its children is being dragged. This can be useful to help manage z-index: we recommend using this class to set a z-index for the drag parent group above that of the other groups, which will ensure that the element you are dragging will appear on top of other groups.
 * @group CSS Classes
 * @category Element dragging
 */
export declare const CLASS_DRAG_ORIGINAL_GROUP = "jtk-vertex-drag-original-group";
export interface DragHandler<E = Element> {
    selector: string;
    onStart: (params: DragStartEventParams) => boolean;
    onDrag: (params: DragEventParams) => void;
    onStop: (params: DragStopEventParams) => void;
    onDragInit: (el: E, e: MouseEvent) => Element | boolean;
    onDragAbort: (el: E) => void;
    reset: () => void;
    init: (drag: Drag) => void;
    onBeforeStart?: (beforeStartParams: BeforeStartEventParams) => void;
}
export interface GhostProxyingDragHandler extends DragHandler {
    useGhostProxy: (container: any, dragEl: Element) => boolean;
    makeGhostProxy?: GhostProxyGenerator;
}
export interface DragManagerOptions {
    trackScroll?: boolean;
    useSvgContainer?: boolean;
    getCompoundZoom?: () => number;
}
/**
 * Manages element + edge dragging for an instance of the Browser UI.
 *
 * This class maintains a reference to a BrowserUI instance and an underlying Collicat, which is the low level
 * manager for DOM element dragging.
 *
 * @internal
 */
export declare class DragManager {
    protected instance: BrowserJsPlumbInstance;
    protected dragSelection: DragSelection;
    private collicat;
    private drag;
    _draggables: Record<string, any>;
    _dlist: Array<any>;
    _elementsWithEndpoints: Record<string, any>;
    _draggablesForElements: Record<string, any>;
    handlers: Array<{
        handler: DragHandler;
        options: DragHandlerOptions;
    }>;
    private _trackScroll;
    private _filtersToAdd;
    constructor(instance: BrowserJsPlumbInstance, dragSelection: DragSelection, options?: DragManagerOptions);
    setZoom(zoom: number): void;
    addHandler(handler: DragHandler, dragOptions?: DragHandlerOptions): void;
    addSelector(params: DragHandlerOptions, atStart?: boolean): void;
    addFilter(filter: Function | string, exclude?: boolean): void;
    removeFilter(filter: Function | string): void;
    setFilters(filters: Array<[string, boolean]>): void;
    reset(): Array<[string, boolean]>;
    setOption(handler: DragHandler, options: DragHandlerOptions): void;
    canvasPanned(deltas: PointXY): void;
}

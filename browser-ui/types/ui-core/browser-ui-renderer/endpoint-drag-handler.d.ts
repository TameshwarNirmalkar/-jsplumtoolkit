import { DragHandler } from "./drag-manager";
import { BrowserJsPlumbInstance } from "./browser-jsplumb-instance";
import { jsPlumbDOMElement } from './element-facade';
import { Drag, DragStartEventParams, DragStopEventParams, DragEventParams, BeforeStartEventParams } from "./collicat";
import { BoundingBox } from "../util/util";
import { Endpoint } from "../core/endpoint/endpoint";
import { EndpointRepresentation } from "../core/endpoint/endpoint-representation";
import { LightweightFloatingAnchor } from "../core/factory/anchor-record-factory";
import { SourceOrTargetDefinition } from "../core/type-descriptors";
import { Connection } from "../core/connector/connection-impl";
import { BrowserElement } from "./util";
import { PointXY } from "../../core/util";
import { RTree } from "../../core/rtree/rtree";
/**
 * Assigned to any element that is a candidate drop target for an edge that is being dragged
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_DRAG_ACTIVE = "jtk-drag-active";
/**
 * Assigned to a any element that is the current drop target for an edge that is being dragged
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_DRAG_HOVER = "jtk-drag-hover";
/**
 * Defines the default behaviour for edge snap to target - for small targets (width + height is less than 30 pixels), snap to the center.
 * For larger targets, snap to the perimeter. When the mouse is over the target, do not snap.
 * @group Edges
 * @category Edge Snapping
 */
export declare const EDGE_SNAP_DEFAULT = "default";
/**
 * Defines the 'center' behaviour for edge snap to target - always snap to the center, regardless of the size of the target
 * @group Edges
 * @category Edge Snapping
 */
export declare const EDGE_SNAP_CENTER = "center";
/**
 * Defines the 'center' behaviour for edge snap to target - always snap to the perimeter, regardless of the size of the target
 * @group Edges
 * @category Edge Snapping
 */
export declare const EDGE_SNAP_PERIMETER = "perimeter";
/**
 * Types of edge snap available.
 * @group Edges
 * @category Edge Snapping
 */
export type EdgeSnapType = typeof EDGE_SNAP_DEFAULT | typeof EDGE_SNAP_CENTER | typeof EDGE_SNAP_PERIMETER;
type EndpointDropTarget = {
    el: jsPlumbDOMElement;
    endpoint: Endpoint<jsPlumbDOMElement>;
    r: BoundingBox;
    def?: SourceOrTargetDefinition;
    targetEl: jsPlumbDOMElement;
    rank?: number;
    magnet?: boolean;
};
/**
 * Handles dragging of connections between endpoints.
 * @internal
 */
export declare class EndpointDragHandler implements DragHandler {
    protected instance: BrowserJsPlumbInstance;
    private edgeSnapRequiresMagnets;
    jpc: Connection<BrowserElement>;
    existingJpc: boolean;
    private _originalAnchorSpec;
    ep: Endpoint<BrowserElement>;
    endpointRepresentation: EndpointRepresentation<any>;
    canvasElement: BrowserElement;
    private _activeDefinition;
    placeholderInfo: {
        id?: string;
        element?: jsPlumbDOMElement;
    };
    floatingIndex: number;
    floatingId: string;
    floatingElement: BrowserElement;
    floatingEndpoint: Endpoint<BrowserElement>;
    floatingAnchor: LightweightFloatingAnchor;
    _stopped: boolean;
    inPlaceCopy: any;
    endpointDropTargets: Array<EndpointDropTarget>;
    currentDropTarget: any;
    payload: any;
    floatingConnections: Record<string, Connection<BrowserElement>>;
    _forceReattach: boolean;
    _forceDetach: boolean;
    mousedownHandler: (e: any) => void;
    mouseupHandler: (e: any) => void;
    selector: string;
    /**
     * Tracks drop targets, currently only for the magnetizeToTarget method ("proximity connect"), but could
     * be used for the main drop stuff too. It's unlikely that will make it into 6.x, but in 7.x.
     * @internal
     */
    rtree: RTree;
    constructor(instance: BrowserJsPlumbInstance, edgeSnapRequiresMagnets: boolean);
    private _resolveDragParent;
    /**
     * For the given point, test if it intersects the bounding rect of any of our drop targets (with a 50 pixels buffer). If so,
     * test if the point is inside the rectangle, in which case we return the point unchanged. But otherwise it must be in the
     * buffer, so we find the closest face midpoint to that point and snap to there.
     * @param p Point to test
     * @param edgeSnapThreshold Buffer to set around point when testing for intersections, defaults to 50.
     * @param edgeSnapSizeThreshold Threshold that defines a small vs large target. If a target exceeds this value in either axis it is
     * deemed large, and then we may snap to midpoints.
     * @param edgeSnapType Type of snap to perform.
     * @internal
     */
    _magnetizeToTarget(p: PointXY, edgeSnapThreshold: number, edgeSnapSizeThreshold: number, edgeSnapType: EdgeSnapType): PointXY;
    private _mousedownHandler;
    /**
     * cleans up any endpoints added from a mousedown on a source that did not result in a connection drag replaces
     * what in previous versions was a mousedown/mouseup handler per element.
     * @param e
     * @internal
     */
    private _mouseupHandler;
    /**
     * At the beginning of a drag, this method can be used to perform some setup in a handler, and if it returns a DOM
     * element, that element will be the one used for dragging.
     * @param el The element that will be dragged unless we return something different.
     * @internal
     */
    onDragInit(el: Element): Element;
    /**
     * @internal
     * @param el
     */
    onDragAbort(el: Element): void;
    /**
     * Makes the element that is the placeholder for dragging. This element gets `managed` by the instance, and `unmanaged` when dragging
     * ends.
     * @param ipco
     * @param ips
     * @internal
     */
    private _makeDraggablePlaceholder;
    private _cleanupDraggablePlaceholder;
    /**
     * @internal
     */
    reset(): void;
    /**
     * @internal
     * @param drag
     */
    init(drag: Drag): void;
    /**
     * @internal
     * @param scope
     * @param data
     */
    private startNewConnectionDrag;
    /**
     * Starts the drag of an existing connection, either by its target or its source.
     * @internal
     */
    private startExistingConnectionDrag;
    /**
     * Returns whether or not a connection drag should start, and, if so, optionally returns a payload to associate with the drag.
     * @internal
     */
    private _shouldStartDrag;
    /**
     * Creates the floating endpoint used in a connection drag.
     * @param canvasElement
     * @internal
     */
    private _createFloatingEndpoint;
    /**
     * Populate the list of drop targets based upon what is being dragged.
     * @param canvasElement Element that the connection drag has started on.
     * @param event The event that instigated a connection drag
     * @internal
     */
    private _populateTargets;
    /**
     * For a given drag selector, find the current list of target elements that match, according to the selector's redrop policy.
     * @param dragSelector
     * @internal
     */
    private _findTargetZones;
    onStart(p: DragStartEventParams): boolean;
    onBeforeStart(beforeStartParams: BeforeStartEventParams): void;
    onDrag(params: DragEventParams): boolean;
    private _maybeCleanup;
    private _reattachOrDiscard;
    onStop(p: DragStopEventParams): void;
    /**
     * Looks for a source selector on the instance that matches the target of the given event.
     * @param evt
     * @internal
     */
    private _getSourceDefinition;
    /**
     * Create - or retrieve - an appropriate endpoint for a connection drop.
     * @param p
     * @param jpc
     * @internal
     */
    private _getDropEndpoint;
    private _doForceReattach;
    private _shouldReattach;
    private _discard;
    private _drop;
    private _registerFloatingConnection;
    private _getFloatingAnchorIndex;
}
export {};

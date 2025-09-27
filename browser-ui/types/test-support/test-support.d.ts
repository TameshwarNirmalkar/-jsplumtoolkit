import { MiniviewPlugin, MiniviewPluginOptions } from "../browser-ui-plugin-miniview/miniview-plugin";
import { BrowserJsPlumbInstance } from "../ui-core/browser-ui-renderer/browser-jsplumb-instance";
import { Surface } from "../browser-ui/surface";
import { Endpoint } from "../ui-core/core/endpoint/endpoint";
import { Connection } from "../ui-core/core/connector/connection-impl";
import { JsPlumbToolkit, JsPlumbToolkitOptions, LoadOptions } from "../core/toolkit";
import { Edge, Group, ObjectData, Node, Vertex, Port } from "../core/model/graph";
import { BrowserUIBase, TemplateRenderer } from "../browser-ui/browser-ui-instance";
import { EventManager } from "../ui-core/browser-ui-renderer/event-manager";
import { SurfaceRenderOptions } from "../browser-ui/surface-render-options";
import { ObjectInfo } from "../core/datasource";
import { SurfaceAnimator } from "../browser-ui-anim/anim";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { PointXY } from "../core/util";
/**
 * @internal
 */
interface TestHarnessMiniviewPluginOptions extends MiniviewPluginOptions {
    width?: number;
    height?: number;
}
declare function _addDiv(id: string, parent?: HTMLElement, className?: string, styles?: Record<string, string>): any;
declare function _addDivs(ids: Array<string>, parent?: HTMLElement): void;
declare function _cleanup(): void;
/**
 * Tests that the two values are no further than `amount` apart.
 * @param v1 First value to compare
 * @param v2 Second value to compare
 * @param amount Optional, defaults to 0.0005.
 * @returns
 */
declare function delta(v1: string | number, v2: string | number, amount: number): boolean;
declare function getEdgeCanvas(connection: Connection<Element>): any;
declare function getPortCanvas(ep: Endpoint<Element>): any;
/**
 * Make an event for the given element. Events use page coordinates so we just use the getBoundingClientRect()
 * method on the given element. The event is positioned on the center of the given element.
 * @param surface
 * @param el
 * @returns a SynthesizedEvent
 * @internal
 */
declare function _makeEvt(el: Element, data?: Record<string, any>, locationOnTarget?: PointXY): SynthesizedEvent;
/**
 * An object conforming to enough of the Event interface to be used to trigger events in the DOM by the jsPlumbToolkitTestHarness.
 * @group Test Support
 */
export interface SynthesizedEvent {
    clientX: number;
    clientY: number;
    screenX: number;
    screenY: number;
    pageX: number;
    pageY: number;
}
/**
 * Callbacks you can provide to connection drag methods in the jsPlumbToolkitTestHarness to interrupt the process
 * and inspect what's going on.
 * @public
 */
export interface ConnectionDragEventHandlers {
    start?: Function;
    down?: Function;
    move?: Function;
    up?: Function;
}
/**
 * Handlers you can pass as an argument to various element drag methods in the jsPlumbToolkitTestHarness, to
 * interrupt the drag and inspect what's going on.
 * @public
 */
export interface DragEventHandlers {
    afterDown?: Function;
    afterMove?: Function;
    afterUp?: Function;
}
/**
 * Synthesize an event
 * @param l
 * @param t
 * @returns a SynthesizedEvent
 * @internal
 */
declare function _evt(l: number, t: number, values?: Record<string, any>): SynthesizedEvent;
declare function _nudgeEvent(evt: SynthesizedEvent, dx: number, dy: number): SynthesizedEvent;
/**
 * @internal
 */
export interface ContainerOptions {
    width?: number;
    height?: number;
}
/**
 * @internal
 */
export declare const jsPlumbToolkitTestSupport: {
    addDiv: typeof _addDiv;
    addDivs: typeof _addDivs;
    cleanup: typeof _cleanup;
    delta: typeof delta;
    DOWN_EVENT: string;
    UP_EVENT: string;
    MOVE_EVENT: string;
    isTouchDevice: boolean;
    makeEvent: typeof _makeEvt;
    makeEventAt: typeof _evt;
    nudgeEvent: typeof _nudgeEvent;
    getEdgeCanvas: typeof getEdgeCanvas;
    getPortCanvas: typeof getPortCanvas;
    defaultEventManager: EventManager;
    /**
     * Drag any element around, not just elements managed by the surface.
     * @param el
     * @param dx
     * @param dy
     */
    dragElementBy: (el: Element, dx: number, dy: number, eventHandlers?: DragEventHandlers) => void;
    attachToSurface: (surface: Surface) => jsPlumbToolkitTestHarness;
    create: (toolkitParams: JsPlumbToolkitOptions, renderParams: SurfaceRenderOptions, containerParams?: ContainerOptions, templateRenderer?: TemplateRenderer<any>) => jsPlumbToolkitTestHarness;
    trigger: (m: EventManager, el: Element, evt: string, x: number, y: number) => void;
    getTransform: (el: HTMLElement) => {
        translateX: number;
        translateY: number;
        scale: number;
    };
};
/**
 * Provides a set of methods you can use in your unit/component tests to simulate a user interacting with a UI rendered by JsPlumb.
 * @public
 */
export declare class jsPlumbToolkitTestHarness {
    toolkit: BrowserUIBase;
    /**
     * @internal
     */
    eventManager: any;
    /**
     * @internal
     */
    surface: Surface;
    /**
     * @internal
     */
    undoManager: any;
    /**
     * @internal
     */
    _edgePathEditor: any;
    /**
     * @internal
     */
    consoleOutput: string;
    constructor(toolkit: BrowserUIBase, surface?: Surface);
    /**
     * @internal
     */
    get jsplumb(): BrowserJsPlumbInstance;
    /**
     * @internal
     */
    get container(): any;
    /**
     * @internal
     */
    get edgePathEditor(): any;
    /**
     * Destroy the underlying Surface and remove the test harness container from the DOM.
     * @public
     */
    destroy(): void;
    /**
     * Start editing the given Edge. Your surface must be configured for editable edge paths for this method to have any effect.
     * @param edge - Edge to edit
     * @param params - Optional editor params. The type of this object depends on the type of the edge that is to be edited.
     * @public
     */
    startEditing(edge: Edge, params?: any): void;
    /**
     * Stop editing an Edge. Your surface must be configured for editable edge paths for this method to have any effect.
     * @public
     */
    stopEditing(): void;
    /**
     * Render the current Toolkit to a Surface. Used by JsPlumb's tests; not part of the public API.
     * @internal
     * @param renderParams
     * @param containerParams
     */
    render(renderParams: SurfaceRenderOptions, containerParams?: any): Surface;
    /**
     * Execute `querySelectorAll(...)` on the current container and return the results.
     * @param selector
     * @public
     * @return A NodeList of matching elements.
     */
    querySelectorAll(selector: string): any;
    /**
     * Execute `querySelector(...)` on the current container and return the results.
     * @param selector
     * @public
     * @return A matching DOM element, or null
     */
    querySelector(selector: string): any;
    /**
     * Randomly drag a node/group around. Can be useful to ensure the model is being updated, or you're getting
     * callbacks you expect, etc. We use this internally when we just want a node to move and we don't care where
     * it moves to.
     * @param obj Either a Node/Group, or the ID of a Node/Group, or the DOM element representing some Node/Group
     * @param callbacks Optional set of event handlers to invoke during the drag.
     * @public
     * @return void
     */
    dragANodeAround(obj: Element | string | Node | Group, callbacks?: ConnectionDragEventHandlers): void;
    /**
     * Randomly drag a DOM element around.
     * @param el Some DOM element. Doesn't need to be an element that represents a vertex in your model.
     * @public
     * @return void
     */
    dragAnElementAround(el: BrowserElement): void;
    /**
     * Shortcut to the underlying `load` method of the toolkit.
     * @param options
     * @public
     */
    load(options: LoadOptions): JsPlumbToolkit;
    /**
     * Run a function and capture the console output. Used internally by JsPlumb's unit tests; included in the
     * public API on the off chance it will be useful for others.
     * @param fn
     * @public
     */
    withConsole(fn: Function): void;
    /**
     * Shortcut to the underlying `clear` method of the toolkit.
     * @public
     */
    clear(): JsPlumbToolkit;
    /**
     * For the given argument, find and return the corresponding DOM element.
     * @param obj A node/group/port id, or node/group/port, or a DOM element.
     * @public
     */
    getRenderedElement(obj: Element | string | Node | Group | ObjectData): Element;
    /**
     * For the given edge id, find and return the underlying Connection used to render it.
     * @param edgeId An edge ID
     * @public
     */
    getRenderedConnection(edgeId: string): Connection<Element>;
    /**
     * Drag the given node into the given group.
     * @param node Node id, Node, or DOM element.
     * @param group Group id, Group, or DOM element.
     * @public
     */
    dragNodeIntoGroup(node: string | Node | Element, group: string | Group | Element): void;
    /**
     * Gets a Group from the underlying Toolkit.
     * @param obj Group Id or DOM element representing the Group
     * @public
     */
    getGroup(obj: Element | string): ObjectInfo<Group>;
    /**
     * Gets a Node from the underlying Toolkit.
     * @param obj Node Id or DOM element representing the node.
     * @public
     */
    getNode(obj: Element | string): ObjectInfo<Node>;
    /**
     * Find the corresponding Toolkit object for the given input.
     * @param obj A string representing an ID, a DOM element, a connection, or an existing Toolkit object.
     * @returns an object containing the given model object, plus its id, and type etc.
     * @public
     */
    getToolkitObject<T = any>(obj: Element | Connection<Element> | string | Node | Group | Edge | ObjectData): ObjectInfo<T>;
    /**
     * Drag the given Node/Group to the given [x,y], which are canvas coordinates.
     * @param obj  Node id, node, or DOM element.
     * @param x Location on canvas in X axis to position top left corner of the node.
     * @param y Location on canvas in Y axis to position top left corner of the node.
     * @public
     */
    dragVertexTo(obj: string | Node | Element, x: number, y: number): void;
    /**
     * Drag the given Node/Group by the given x/y amounts.
     * @param obj Node/Group id, node, group or DOM element.
     * @param x Amount to move in X axis
     * @param y Amount to move in Y axis
     * @param eventHandlers Optional callbacks to invoke at various points in the drag lifecycle.
     * @param metaKeys Optional map of meta keys to set on the events used to model the drag.
     * @public
     */
    dragVertexBy(obj: string | Node | Element, x: number, y: number, eventHandlers?: DragEventHandlers, metaKeys?: Record<string, boolean>): void;
    /**
     * Drag the given DOM element by the given x/y amounts.
     * @param el DOM element to drag.
     * @param x Amount to move in X axis
     * @param y Amount to move in Y axis
     * @param eventHandlers Optional callbacks to invoke at various points in the drag lifecycle.
     * @param metaKeys Optional map of meta keys to set on the events used to model the drag.
     * @public
     */
    dragElementBy(el: BrowserElement, x: number, y: number, eventHandlers?: DragEventHandlers, metaKeys?: Record<string, boolean>): void;
    /**
     * Drag a DOM element over a number of stages, advancing a little each time.
     * @param el DOM element to drag.
     * @param x Amount to move in X axis
     * @param y Amount to move in Y axis
     * @param stages How many stages to break the drag up into.
     * @param eventHandlers Optional callbacks to invoke at various points in the drag lifecycle. If you provide an `afterMove` callback,
     * it will be invoked after each step of the drag.
     * @param metaKeys Optional map of meta keys to set on the events used to model the drag.
     * @public
     */
    dragElementByInStages(el: BrowserElement, x: number, y: number, stages?: number, eventHandlers?: DragEventHandlers, metaKeys?: Record<string, boolean>): void;
    /**
     * Drag a Node/Group over a number of stages, advancing a little each time.
     * @param obj Node/Group id, node, group or DOM element.
     * @param x Amount to move in X axis
     * @param y Amount to move in Y axis
     * @param stages How many stages to break the drag up  into.
     * @param eventHandlers Optional callbacks to invoke at various points in the drag lifecycle. If you provide an `afterMove` callback,
     * it will be invoked after each step of the drag.
     * @param metaKeys Optional map of meta keys to set on the events used to model the drag.
     * @public
     */
    dragVertexByInStages(obj: string | Node | Group | BrowserElement, x: number, y: number, stages?: number, eventHandlers?: DragEventHandlers, metaKeys?: Record<string, boolean>): void;
    /**
     * Connect the given source and target via a call on the Toolkit, ie. without using the mouse. If you want
     * to simulate mouse activity being used to establish an edge, use `dragConnection`.
     * @param source Node/Port/Group id, node/port/group, or DOM element.
     * @param target Node/Port/Group id, node/port/group, or DOM element.
     * @param data Optional data for the edge.
     * @public
     * @return an Edge.
     */
    connect(source: string | Node | Port | Group | BrowserElement, target: string | Node | Port | Group | BrowserElement, data?: ObjectData): Edge;
    private _resolveSourceAndTarget;
    /**
     * Drags a connection between two vertices. You can pass in a variety of arguments to this method for both source and target: an Endpoint,
     * a DOM element, a node/group/port ID, or a combination of vertex id + css selector. We use this last variant in JsPlumb's own test suite
     * to ensure that connections can be dragged from specific parts of some element, or that a connection source on an element does not cause the element to be dragged, etc.
     * @param source Either a DOM element, an Endpoint, the ID of some node/group, or a node/group ID and an associated CSS3 selector identifying a part of the vertex's element that should be the source of the drag.
     * @param target Either a DOM element, an Endpoint, the ID of some node/group, or a node/group ID and an associated CSS3 selector identifying a part of the vertex's element that should be the target of the drag.
     * @param callbacks Optional callbacks to invoke during the connection drag
     * @param locationOnTarget Optional spec for exactly where on the target element to drop the connection. Values in this object are expressed
     * as ratios of the width/height of the element. We use this in JsPlumb when we're testing scenarios in which a given vertex has multiple
     * anchor locations assigned to it.
     * @public
     * @return a Connection. You can access the underlying edge via the `.edge` property of the connection.
     */
    dragConnection(source: BrowserElement | string | [string, string] | Endpoint<BrowserElement>, target: BrowserElement | string | [string, string] | Endpoint<BrowserElement>, callbacks?: ConnectionDragEventHandlers, locationOnTarget?: PointXY): Connection<BrowserElement>;
    dragSnapConnection(source: BrowserElement | string | [string, string] | Endpoint<BrowserElement>, target: BrowserElement | string | [string, string] | Endpoint<BrowserElement>, xMargin: number, yMargin: number, callbacks?: ConnectionDragEventHandlers): Connection<BrowserElement>;
    relocateTarget(edge: Edge, newTarget: Endpoint<BrowserElement> | BrowserElement): void;
    /**
     * Use the mouse to drag the target endpoint of the given edge and drop it on distant whitespace, causing the edge to be detached.
     * @param edge
     * @public
     */
    detachEdge(edge: Edge): void;
    /**
     * Trigger the event with the given name on the given object. By default the event will occur in the middle of the DOM element
     * representing the object.
     * @param obj Node/Port/Group id, node/port/group, or DOM element.
     * @param eventName eg 'click', 'mouseover'
     * @param evt Optional, an event you previously created via #makeEvent. Sometimes you want to control the specific location
     * of the event.
     * @public
     */
    trigger(obj: Node | Port | Group | string | BrowserElement, eventName: string, evt: any): void;
    /**
     * Trigger the provided event on the given DOM element.
     * @param el Element to trigger the event on
     * @param eventName Name of the event to trigger
     * @param data Optional data to set on the created event. Any values in this object are copied
     * into the created event via `Object.assign`.
     * @public
     */
    triggerEventOnElement(el: HTMLElement, eventName: string, data?: Record<string, any>): void;
    /**
     * Synthesize an event for the given object. This method is used by other parts of the test harness class
     * and is not something a user of the API will necessarily need to make use of.
     * @param obj Node/Port/Group id, node/port/group, or DOM element.
     * @param dx Optional offset from the center of the x axis of the related DOM element to position the event.
     * @param dy Optional offset from the center of the y axis of the related DOM element to position the event.
     * @returns a SynthesizedEvent
     * @public
     */
    makeEvent(obj: Node | Port | Group | string | BrowserElement, dx: number, dy: number): SynthesizedEvent;
    /**
     * Make an event at the given page location.
     * @param x
     * @param y
     * @public
     */
    makeEventAt(x: number, y: number): SynthesizedEvent;
    /**
     * Gets an Edge.
     * @param obj Edge ID, or Edge object.
     * @public
     */
    getEdge(obj: any): Edge;
    /**
     * Updates an Edge.
     * @param edge Edge, or edge ID.
     * @param data Data to update the edge with.
     * @public
     */
    updateEdge(edge: any, data: any): void;
    /**
     * Gets all edges in the underlying Toolkit.
     * @public
     */
    getAllEdges(): Array<Edge>;
    /**
     * Gets the DOM element that was rendered for some port. May be null.
     * @param obj Port, or port ID.
     * @public
     */
    getRenderedPort(obj: any): Element;
    /**
     * Returns the list of Endpoints associated with the given node/group.
     * @param vertexId
     * @internal
     */
    getEndpoints(vertexId: string): Array<Endpoint<Element>>;
    /**
     * Add a Node to the Toolkit. A convenience wrapper around the same method on the underlying Toolkit.
     * @param data Data for the Node.
     * @public
     */
    addNode(data: ObjectData): Node;
    /**
     * Update a Node in to the Toolkit. A convenience wrapper around the same method on the underlying Toolkit.
     * @param obj Node, or Node Id.
     * @param data Data for the Node.
     * @public
     */
    updateNode(obj: string | Node, data: ObjectData): void;
    /**
     * Add a Group to the Toolkit. A convenience wrapper around the same method on the underlying Toolkit.
     * @param data Data for the Group.
     * @public
     */
    addGroup(data: ObjectData): Group;
    /**
     * Update a Group in the Toolkit. A convenience wrapper around the same method on the underlying Toolkit.
     * @param obj Group, or Group Id.
     * @param data Data for the Group.
     * @public
     */
    updateGroup(obj: string | Group, data: ObjectData): void;
    /**
     * Update a Vertex in the Toolkit. A convenience wrapper around the same method on the underlying Toolkit.
     * @param obj vertex, or vertex Id.
     * @param data Data for the Vertex update.
     * @public
     */
    updateVertex(obj: string | Vertex, data: ObjectData): void;
    /**
     * Clicks on the group with the given ID.
     * @param groupId ID of the group to click on.
     * @public
     */
    clickOnGroup(groupId: string): void;
    /**
     * Clicks on the node with the given ID.
     * @param nodeId ID of the group to click on.
     * @public
     */
    clickOnNode(nodeId: string): void;
    /**
     * Clicks on the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to click on.
     * @public
     */
    clickOnVertex(nodeOrGroupId: string): void;
    /**
     * Double clicks on the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to click on.
     * @public
     */
    dblClickOnVertex(nodeOrGroupId: string): void;
    /**
     * Right-clicks on the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to click on.
     * @public
     */
    rightClickOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a tap event on the node/group with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param nodeOrGroupId ID of the node/group to tap on.
     * @public
     */
    tapOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a tap event on the node with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param nodeId ID of the node to tap on.
     * @public
     */
    tapOnNode(nodeId: string): void;
    /**
     * Simulates a tap event on the group with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param groupId ID of the group to tap on.
     * @public
     */
    tapOnGroup(groupId: string): void;
    /**
     * Simulates a double tap event on the node/group with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param nodeOrGroupId  ID of the node/group to double tap on.
     */
    dblTapOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a double tap event on the node with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param nodeId ID of the node/group to double tap on.
     */
    dblTapOnNode(nodeId: string): void;
    /**
     * Simulates a double tap event on the group with the given id - a tap event is a mousedown followed by a mouseup whose page coordinates are
     * identical to the mousedown event's page coordinates.
     * @param groupId ID of the node/group to double tap on.
     */
    dblTapOnGroup(groupId: string): void;
    /**
     * Simulates a mousemove event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate mousemove on.
     */
    mousemoveOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a mouseover event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate mouseover on.
     */
    mouseoverOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a mouseout event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate mouseout on.
     */
    mouseoutOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a mouseup event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate mouseup on.
     */
    mouseupOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a mouseup event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate mouseup on.
     */
    mousedownOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a right-click event on the node/group with the given id
     * @param nodeOrGroupId  ID of the node/group to simulate right-click on.
     */
    contextmenuOnVertex(nodeOrGroupId: string): void;
    /**
     * Simulates a clicks on the canvas
     * @public
     */
    clickOnCanvas(clickCount?: number, button?: number): void;
    /**
     * Right-clicks on the canvas.
     * @public
     */
    rightClickOnCanvas(clickCount?: number): void;
    /**
     * Clicks on a DOM element
     * @public
     */
    clickOnElement(el: BrowserElement): void;
    /**
     * Clicks on an element inside the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to click on.
     * @param selector CSS selector identifying the child element to click on.
     * @public
     */
    clickOnElementInsideVertex(nodeOrGroupId: string, selector: string): void;
    /**
     * Double clicks on an element inside the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to double click on.
     * @param selector CSS selector identifying the child element to click on.
     * @public
     */
    dblClickOnElementInsideVertex(nodeOrGroupId: string, selector: string): void;
    /**
     * Taps on a DOM element (mousedown followed by mouseup)
     * @public
     */
    tapOnElement(el: BrowserElement): void;
    /**
     * Taps on a DOM element inside the node/group with the given ID.
     * @param nodeOrGroupId ID of the node/group to tap on.
     * @param selector CSS selector identifying the child element to click on.
     * @public
     */
    tapOnElementInsideVertex(nodeOrGroupId: string, selector: string): void;
    /**
     * Double taps on an element inside the node/group with the given ID.
     * @param nodeOrGroupId ID of the node to tap on.
     * @param selector CSS selector identifying the child element to click on.
     * @public
     */
    dblTapOnElementInsideVertex(nodeOrGroupId: string, selector: string): void;
    /**
     * Clicks on the given edge
     * @param edgeId ID of the edge to click on
     * @public
     */
    clickOnEdge(edgeId: string): void;
    /**
     * Double clicks on the given edge
     * @param edgeId ID of the edge
     * @public
     */
    dblClickOnEdge(edgeId: string): void;
    /**
     * Taps on the given edge
     * @param edgeId ID of the edge
     * @public
     */
    tapOnEdge(edgeId: string): void;
    /**
     * Double taps on the given edge
     * @param edgeId ID of the edge
     * @public
     */
    dblTapOnEdge(edgeId: string): void;
    /**
     * Trigger a mousedown event on the edge with the given id.
     * @param edgeId
     * @public
     */
    mousedownOnEdge(edgeId: string): void;
    /**
     * Trigger a mouseup event on the edge with the given id.
     * @param edgeId
     * @public
     */
    mouseupOnEdge(edgeId: string): void;
    /**
     * Trigger a mouseover event on the edge with the given id.
     * @param edgeId
     * @public
     */
    mouseoverOnEdge(edgeId: string): void;
    /**
     * Trigger a mouseout event on the edge with the given id.
     * @param edgeId
     * @public
     */
    mouseoutOnEdge(edgeId: string): void;
    /**
     * Trigger a right click event on the edge with the given id.
     * @param edgeId
     * @public
     */
    contextmenuOnEdge(edgeId: string): void;
    /**
     * Clicks on the overlay with the given ID, on the given Edge.
     * @param edgeId ID of the Edge
     * @param overlayId ID of the overlay to click on.
     * @public
     */
    clickOnOverlay(edgeId: string, overlayId: string): void;
    /**
     * Clicks on the endpoint
     * @internal
     */
    clickOnEndpoint(ep: Endpoint<BrowserElement>): void;
    /**
     * Clicks on the port with the given ID on the node with given node id. The port may be represented by
     * an Endpoint or by a DOM element.
     * @param nodeId ID of the node containing the port
     * @param portId ID of the port to click on.
     * @public
     */
    clickOnPort(nodeId: string, portId: string): void;
    /**
     * Returns the count of Edges in the underlying Toolkit.
     * @public
     */
    getEdgeCount(): number;
    /**
     * Drag the given element onto the canvas, optionally at a specific x,y. Use this when you want to test drag/drop
     * from some palette.
     * @param el Element to drop onto the canvas.
     * @param x Optional, defaults to 250.
     * @param y Optional, defaults to 250.
     * @public
     */
    dragElementToCanvas(el: BrowserElement, x: number, y: number): void;
    /**
     * Add a miniview to this test harness.
     * @param miniviewOptions Options for the miniview.
     * @internal
     */
    addMiniview(miniviewOptions: TestHarnessMiniviewPluginOptions): MiniviewPlugin;
    /**
     * Gets the position in the DOM of the element representing the given Node or Group
     * @param v
     * @public
     */
    getDOMPosition(v: string | Node | Group): PointXY;
    /**
     * Returns whether or not the DOM element representing the given vertex is at the given point `p`.
     * @param v node/group or id of node/group
     * @param x x location to test
     * @param y y location to test
     * @public
     */
    isAtPosition(v: string | Node | Group, x: number, y: number): boolean;
    /**
     * Attaches a SurfaceAnimator to the surface, and returns it.
     * @internal
     */
    attachAnimator(): SurfaceAnimator;
    /**
     * Helper to test that a value is the same as some target, within our tolerance (0.00000000001).
     * In rare instances the trigonometry stuff needs a little bit of leeway.
     * @internal
     */
    within(val: number, target: number, _ok: Function, msg: string): void;
}
export {};

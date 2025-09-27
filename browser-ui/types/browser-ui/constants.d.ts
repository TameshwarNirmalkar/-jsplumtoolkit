export declare const EVENT_AFTER_LAYOUT_REFRESH = "afterLayoutRefresh";
export declare const EVENT_ADHOC_LAYOUT = "adhocLayout";
/**
 * A click on the whitespace of a Surface.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CANVAS_CLICK = "canvasClick";
/**
 * A double click on the whitespace of a Surface.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CANVAS_DBL_CLICK = "canvasDblClick";
/**
 * Fired when a connection has been edited by mouse/pointer activity.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_EDIT = "connectionEdit";
/**
 * Fired when a group has been resized.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_GROUP_RESIZE = "group:resize";
/**
 * Fired when a group's layout has been run.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_GROUP_RELAYOUT = "group:relayout";
/**
 * Fired at the end of a lasso operation.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_LASSO_END = "lasso:end";
/**
 * Fired when the visible state of some node changes.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_NODE_VISIBILITY = "node:visibility";
/**
 * Fired when a node has just been rendered.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_NODE_RENDERED = "node:render";
/** @internal **/
export declare const EVENT_OBJECT_REPAINTED = "objectRepainted";
/**
 * Fired continuously as the surface is being panned.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_PAN = "pan";
/**
 * Fired after a relayout of the surface.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_RELAYOUT = "relayout";
/**
 * Fired when a vertex has been resized.
 * @group Events
 * @category UI Events
  */
export declare const EVENT_RESIZE = "resize";
/**
 * Fired when a vertex has been rotated.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ROTATE = "rotate";
/**
 * Fired when the mode of a surface changes (such as from 'pan' to 'select' etc)
 * @group Events
 * @category UI Events
 */
export declare const EVENT_SURFACE_MODE_CHANGED = "modeChanged";
/**
 * @internal
 */
export declare const EVENT_STATE_RESTORED = "state:restore";
/**
 * @internal
 */
export declare const EVENT_DIRECT_RENDER_RELAYOUT = "directRender:relayout";
/**
 * @internal
 */
export declare const EVENT_RENDER_START = "render:start";
/**
 * @internal
 */
export declare const EVENT_RENDER_END = "render:end";
/**
 * @internal
 */
export declare const EVENT_PLUGIN_ADDED = "plugin:added";
/**
 * @internal
 */
export declare const EVENT_PLUGIN_REMOVED = "plugin:removed";
/**
 * @internal
 */
export declare const EVENT_INTERNAL_VERTEX_UPDATED = "internal.vertex:updated";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Sets the optional offset, in absolute pixels, of the anchor in the
 * X axis from the value computed by its location. The default for this is 0.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_OFFSET_X = "data-jtk-offset-x";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Sets the optional offset, in absolute pixels, of the anchor in the
 * Y axis from the value computed by its location. The default for this is 0.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_OFFSET_Y = "data-jtk-offset-y";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Fixes the x location of the anchor for the endpoint on the element.
 * The value is a proportional value of travel along the given axis: a value of `0.75` means three quarters of the way along, for instance.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_ANCHOR_X = "data-jtk-anchor-x";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Fixes the y location of the anchor for the endpoint on the element.
 * The value is a proportional value of travel along the given axis: a value of `0.75` means three quarters of the way along, for instance.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_ANCHOR_Y = "data-jtk-anchor-y";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Sets the orientation for the given anchor in the X axis. The orientation
 * of an anchor defines the initial direction in which an edge attached to the associated endpoint should travel. Valid
 * values for this attribute are "0" - no preference - or "1" - travel in the X direction.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_ORIENTATION_X = "data-jtk-orientation-x";
/**
 * Only valid when `data-jtk-endpoint="true"` is set. Sets the orientation for the given anchor in the Y axis. The orientation
 * of an anchor defines the initial direction in which an edge attached to the associated endpoint should travel. Valid values
 * for this attribute are "0" - no preference - or "1" - travel in the Y direction.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @endpoint
 */
export declare const ATTRIBUTE_ORIENTATION_Y = "data-jtk-orientation-y";
/**
 * This attribute indicates that the given element is the specific DOM element to which connections for the given port
 * should be attached. It is distinct from `data-jtk-port-id` in that this attribute is a "physical" presence of a port.
 * Connections to/from the associated port are attached to this DOM element, and not to the element representing the vertex to which the port belongs.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_PORT = "data-jtk-port";
/**
 * This attribute indicates the ID of the logical port that the element represents. A logical port is one which exists in the data model,
 * but connections to/from the port in the UI are shown as being attached to the vertex to which the port belongs. Don't confuse this with the
 * `data-jtk-port` attribute. When you drag a connection to/from some DOM element with this attribute set, you are
 * instructing JsPlumb to associate the source/target of the new edge with a port with the specified ID, but that the edge
 * should be connected visually to the DOM element representing the vertex.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_PORT_ID = "data-jtk-port-id";
/**
 * Optional attribute used to tell JsPlumb the type of the port represented by the given element. Maps to a port type
 * defined in your view.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_PORT_TYPE = "data-jtk-port-type";
/**
 * Optional attribute used to tell JsPlumb what `type` to use from some element that has `data-jtk-source="true"` set.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_EDGE_TYPE = "data-jtk-edge-type";
/**
 * Indicates the given DOM element acts as a source for edges dragged with the mouse/touch events. Any element with
 * this attribute set will automatically be excluded from instigating a drag of the vertex on which the element resides
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_SOURCE = "data-jtk-source";
/**
 * Indicates the given DOM element acts as a target for edges dragged with the mouse/touch events. Elements with this
 * attribute set are not excluded from instigating a drag of the vertex on which the element resides.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_TARGET = "data-jtk-target";
/**
 * Indicates the ID of the logical port that the element represents when it is acting as an edge source. In some situations you might want to use the same element as a source and target, but have the data model use different logical ports.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @advanced
 */
export declare const ATTRIBUTE_JTK_SOURCE_PORT_ID = "data-jtk-source-port-id";
/**
 * Indicates the ID of the logical port that the element represents when it is acting as an edge target.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @advanced
 */
export declare const ATTRIBUTE_JTK_TARGET_PORT_ID = "data-jtk-target-port-id";
/**
 * Indicates the ID of the physical port that the element represents when it is acting as an edge source. In some
 * situations you might want to use the same element as a source and target, but have the data model use different ports ids. See discussion
 * for `data-jtk-port` to read about how this differs from `data-jtk-source-port-id`
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @see {@link ATTRIBUTE_JTK_PORT}
 * @advanced
 */
export declare const ATTRIBUTE_JTK_SOURCE_PORT = "data-jtk-source-port";
/**
 * Indicates the ID of the physical port represented by this element when the element is acting as the target of some edge. See discussion
 * at `data-jtk-port` to read about how this differs from `data-jtk-target-port-id`
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @see {@link ATTRIBUTE_JTK_PORT}
 */
export declare const ATTRIBUTE_JTK_TARGET_PORT = "data-jtk-target-port";
/**
 * Indicates the type of the port represented by this element when the element is acting as the source of some edge. Maps to a port type
 * defined in your view. In some situations you might want to use the same element as a source and target, but have the data model use different ports types.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @advanced
 */
export declare const ATTRIBUTE_JTK_SOURCE_PORT_TYPE = "data-jtk-source-port-type";
/**
 * Indicates the type of the port represented by this element when the element is acting as the target of some edge. Maps to a port type
 * defined in your view.
 * @group DOM Attributes
 * @category Connectivity Attributes
 * @advanced
 */
export declare const ATTRIBUTE_JTK_TARGET_PORT_TYPE = "data-jtk-target-port-type";
/**
 * Indicates the element acts as a magnet, when edge snapping is turned on.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_MAGNET = "data-jtk-magnet";
/**
 * When present on an element marked as a source or target, this attribute indicates that JsPlumb should create an endpoint
 * for that end of the edge, rather than connecting the edge to the DOM element itself.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ATTRIBUTE_JTK_ENDPOINT = "data-jtk-endpoint";
/**
 * This constant defines the HTML tag representing an endpoint inside a template. We've grouped it with the DOM
 * attributes but this is an element.
 * @group DOM Attributes
 * @category Connectivity Attributes
 */
export declare const ELEMENT_JTK_ENDPOINT = "jtk-endpoint";
/**
 * Assigned to the DOM element a surface is rendered to.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE = "jtk-surface";
/**
 * Assigned to the DOM element a surface is rendered to when direct rendering is switched on.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_DIRECT = "jtk-surface-direct-render";
/**
 * Assigned to the Surface's DOM element when JsPlumb detects the device supports touch events.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_TOUCH_DEVICE = "jtk-surface-touch-device";
/**
 * Assigned to the Surface's DOM element when JsPlumb detects the device supports pointer events.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_POINTER_DEVICE = "jtk-surface-pointer-device";
/**
 * Assigned to the Surface's DOM element when panning is disabled.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_NO_PAN = "jtk-surface-nopan";
/**
 * Assigned to the canvas element used by a Surface - the DOM element that is the parent of all vertices and edges.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_CANVAS = "jtk-surface-canvas";
/**
 * Assigned by the PanButtons plugin to each of the pan buttons it adds around the surface.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN_LEFT}
 * @see {@link CLASS_SURFACE_PAN_TOP}
 * @see {@link CLASS_SURFACE_PAN_RIGHT}
 * @see {@link CLASS_SURFACE_PAN_BOTTOM}
 */
export declare const CLASS_SURFACE_PAN = "jtk-surface-pan";
/**
 * Assigned by the PanButtons plugin to the pan button it adds on the left edge of the surface.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN}
 */
export declare const CLASS_SURFACE_PAN_LEFT = "jtk-surface-pan-left";
/**
 * Assigned by the PanButtons plugin to the pan button it adds on the top edge of the surface.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN}
 */
export declare const CLASS_SURFACE_PAN_TOP = "jtk-surface-pan-top";
/**
 * Assigned by the PanButtons plugin to the pan button it adds on the right edge of the surface.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN}
 */
export declare const CLASS_SURFACE_PAN_RIGHT = "jtk-surface-pan-right";
/**
 * Assigned by the PanButtons plugin to the pan button it adds on the bottom edge of the surface.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN}
 */
export declare const CLASS_SURFACE_PAN_BOTTOM = "jtk-surface-pan-bottom";
/**
 * Assigned by the PanButtons plugin when the user is pressing a pan button and a pan is in motion.
 * @group CSS Classes
 * @category Pan Buttons Plugin
 * @see {@link CLASS_SURFACE_PAN}
 */
export declare const CLASS_SURFACE_PAN_ACTIVE = "jtk-surface-pan-active";
/**
 * Assigned by the Surface to a DOM element representing a vertex in the Toolkit's current selection.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_SELECTED_ELEMENT = "jtk-surface-selected-element";
/**
 * Assigned by the Surface to a DOM element representing an edge in the Toolkit's current selection.
 * @group CSS Classes
 * @category Edges
 */
export declare const CLASS_SURFACE_SELECTED_CONNECTION = "jtk-surface-selected-connection";
/**
 * Assigned by the Surface to its canvas while the canvas is being panned (either programmatically or via pointer/touch)
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_PANNING = "jtk-surface-panning";
/**
 * Assigned by the Surface to a vertex element that is being dragged
 * @group CSS Classes
 * @category Element dragging
 */
export declare const CLASS_SURFACE_ELEMENT_DRAGGING = "jtk-surface-element-dragging";
/**
 * Assigned by the Surface to the vertex element(s) that was/were the most recently dragged elements.
 * @group CSS Classes
 * @category Element dragging
 */
export declare const CLASS_MOST_RECENTLY_DRAGGED = "jtk-most-recently-dragged";
/**
 * Assigned by the Surface to the DOM element representing an edge that is currently being dragged
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SURFACE_EDGE_DRAGGING = "jtk-surface-edge-dragging";
/**
 * Assigned to the DOM element representing a lasso
 * @group CSS Classes
 * @category Lasso plugin
 */
export declare const CLASS_LASSO = "jtk-lasso";
/**
 * Assigned to each DOM element representing part of the lasso mask, when the lasso is inverted mode. The lasso
 * mask consists of four parts, one to the left, right, top and bottom of the area that has been lassoed.
 * @group CSS Classes
 * @category Lasso plugin
 * @see {@link CLASS_LASSO_MASK_BOTTOM}
 * @see {@link CLASS_LASSO_MASK_TOP}
 * @see {@link CLASS_LASSO_MASK_LEFT}
 * @see {@link CLASS_LASSO_MASK_RIGHT}
 */
export declare const CLASS_LASSO_MASK = "jtk-lasso-mask";
/**
 * Assigned to the DOM element representing the left part of the lasso mask, when the lasso is inverted mode.
 * @group CSS Classes
 * @category Lasso plugin
 * @see {@link CLASS_LASSO_MASK}
 */
export declare const CLASS_LASSO_MASK_LEFT = "jtk-lasso-mask-left";
/**
 * Assigned to the DOM element representing the top part of the lasso mask, when the lasso is inverted mode.
 * @group CSS Classes
 * @category Lasso plugin
 * @see {@link CLASS_LASSO_MASK}
 */
export declare const CLASS_LASSO_MASK_TOP = "jtk-lasso-mask-top";
/**
 * Assigned to the DOM element representing the right part of the lasso mask, when the lasso is inverted mode.
 * @group CSS Classes
 * @category Lasso plugin
 * @see {@link CLASS_LASSO_MASK}
 */
export declare const CLASS_LASSO_MASK_RIGHT = "jtk-lasso-mask-right";
/**
 * Assigned to the DOM element representing the bottom part of the lasso mask, when the lasso is inverted mode.
 * @group CSS Classes
 * @category Lasso plugin
 * @see {@link CLASS_LASSO_MASK}
 */
export declare const CLASS_LASSO_MASK_BOTTOM = "jtk-lasso-mask-bottom";
/**
 * Assigned by the Miniview to the DOM element into which it was rendered.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW = "jtk-miniview";
/**
 * Assigned by the Miniview to the DOM element into which is renders vertices.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_CANVAS = "jtk-miniview-canvas";
/**
 * Assigned by the Miniview to the DOM element that provides the visual cue showing the user how the viewport of the
 * miniview relates to the entire dataset, and which the user can drag to pan.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_PANNER = "jtk-miniview-panner";
/**
 * Assigned by the Miniview to a DOM element representing a node.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_ELEMENT = "jtk-miniview-element";
/**
 * Assigned by the Miniview to a DOM element representing a group.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_GROUP_ELEMENT = "jtk-miniview-group-element";
/**
 * Assigned by the Miniview to its canvas when the user is panning it.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_PANNING = "jtk-miniview-panning";
/**
 * Assigned by the Miniview to the collapse button.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_COLLAPSE = "jtk-miniview-collapse";
/**
 * Assigned by the Miniview to its container DOM element when it has been collapsed.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_COLLAPSED = "jtk-miniview-collapsed";
/**
 * Assigned by the Miniview to its container DOM element when 'clickToCenter' mode is switched on.
 * @group CSS Classes
 * @category Miniview plugin
 */
export declare const CLASS_MINIVIEW_CLICK_TO_CENTER = "jtk-miniview-click-to-center";
/**
 * Assigned by the Surface to the document body while the user is dragging a vertex or edge. See jsplumbtoolkit.css for
 * the specific rules.
 * @group CSS Classes
 * @category Surface
 */
export declare const CLASS_SELECT_DEFEAT = "jtk-drag-select-defeat";
/**
 * Assigned by the Surface to a DOM element that represents a node.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_NODE = "jtk-node";
/**
 * Assigned by the Surface to a DOM element that represents a port.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_PORT = "jtk-port";
/**
 * Assigned by the Surface to a DOM element that represents a group.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_GROUP = "jtk-group";
/**
 * Assigned by the surface to a node rendered as a default when no component/template mapping was provided.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_DEFAULT_NODE = "jtk-default-node";

/**
 * A click event.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CLICK = "click";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONTEXTMENU = "contextmenu";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_DBL_CLICK = "dblclick";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_DBL_TAP = "dbltap";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_FOCUS = "focus";
/**
 * Mousedown/touchstart event. JsPlumb will automatically map this event to EVENT_TOUCHSTART if the device supports
 * touch events.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEDOWN = "mousedown";
/**
 * Mouse enter events are fired by a browser when the mouse pointer enters the bounds of some DOM element.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEENTER = "mouseenter";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEEXIT = "mouseexit";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEMOVE = "mousemove";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEUP = "mouseup";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEOUT = "mouseout";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_MOUSEOVER = "mouseover";
/**
 * A tap event is a synthesized event in which JsPlumb captures a mousedown/touchstart followed by, within some time period,
 * a mouseup/touchend. If the event target's position has not changed between the two events, a tap event is fired. It is often
 * preferable to bind to this event rather than EVENT_CLICK, because a browser will fire a click event even if the event target has
 * changed position between mousedown and mouseup. So you can get spurious click events reported while dragging elements, for example.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_TAP = "tap";
/**
 * @internal
 */
export declare const EVENT_TOUCHSTART = "touchstart";
/**
 * @internal
 */
export declare const EVENT_TOUCHEND = "touchend";
/**
 * @internal
 */
export declare const EVENT_TOUCHMOVE = "touchmove";
/**
 * Fired each time element that is being dragged changes position.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_DRAG_MOVE = "drag:move";
/**
 * Fired after some element has been dragged.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_DRAG_STOP = "drag:stop";
/**
 * Fired at the start of an element drag.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_DRAG_START = "drag:start";
/**
 * @internal
 */
export declare const EVENT_REVERT = "revert";
/**
 * Fired when the user aborts dragging an edge.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_ABORT = "connection:abort";
/**
 * Fired when the user starts to drag a new edge.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_DRAG = "connection:drag";
/**
 * UI fires this event when a connection is being dragged
 * @internal
 */
export declare const EVENT_CONNECTION_DRAGGING = "connection:dragging";
/**
 * UI fires this event when a connection has just been dragged
 * @internal
 */
export declare const EVENT_CONNECTION_DRAG_END = "connection:drag:end";
/**
 * A click event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_CLICK = "element:click";
/**
 * A double click event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_DBL_CLICK = "element:dblclick";
/**
 * A double tap event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_DBL_TAP = "element:dbltap";
/**
 * A mouseout event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_MOUSE_OUT = "element:mouseout";
/**
 * A mouseover event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_MOUSE_OVER = "element:mouseover";
/**
 * A mousemove event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_MOUSE_MOVE = "element:mousemove";
/**
 * A mouseup event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_MOUSE_UP = "element:mouseup";
/**
 * A mousedown event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_MOUSE_DOWN = "element:mousedown";
/**
 * A right click event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_CONTEXTMENU = "element:contextmenu";
/**
 * A tap event on an element
 * @group Events
 * @category UI Events
 */
export declare const EVENT_ELEMENT_TAP = "element:tap";
/**
 * A click event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_CLICK = "endpoint:click";
/**
 * A double click event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_DBL_CLICK = "endpoint:dblclick";
/**
 * A double tap event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_DBL_TAP = "endpoint:dbltap";
/**
 * A mouseout event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_MOUSEOUT = "endpoint:mouseout";
/**
 * A mouseover event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_MOUSEOVER = "endpoint:mouseover";
/**
 * A mouseup event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_MOUSEUP = "endpoint:mouseup";
/**
 * A mousedown event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_MOUSEDOWN = "endpoint:mousedown";
/**
 * A tap event on an endpoint
 * @internal
 */
export declare const EVENT_ENDPOINT_TAP = "endpoint:tap";
/**
 * A click event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_CLICK = "connection:click";
/**
 * A double click event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_DBL_CLICK = "connection:dblclick";
/**
 * A double tap event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_DBL_TAP = "connection:dbltap";
/**
 * A mouseout event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_MOUSEOUT = "connection:mouseout";
/**
 * A mouseover event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_MOUSEOVER = "connection:mouseover";
/**
 * A mouseup event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_MOUSEUP = "connection:mouseup";
/**
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_MOUSEDOWN = "connection:mousedown";
/**
 * A right click event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_CONTEXTMENU = "connection:contextmenu";
/**
 * A tap event on a connection.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_CONNECTION_TAP = "connection:tap";

export declare function cls(...className: Array<string>): string;
export declare function classList(...className: Array<string>): string;
export declare function att(...attName: Array<string>): string;
export declare const SOURCE = "source";
export declare const TARGET = "target";
export declare const BLOCK = "block";
export declare const NONE = "none";
export declare const SOURCE_INDEX = 0;
export declare const TARGET_INDEX = 1;
export declare const PX = "px";
export declare const NOMINAL_SIZE = "50px";
export declare const RELATIVE = "relative";
export declare const ABSOLUTE = "absolute";
export declare const FIXED = "fixed";
export declare const STATIC = "static";
export declare const ATTRIBUTE_GROUP = "data-jtk-group";
/**
 * Written by the UI when the DOM element is being managed. Does not necessarily mean the DOM element represents part of the model.
 * @internal
 */
export declare const ATTRIBUTE_MANAGED = "data-jtk-managed";
/**
 * This attribute can be written onto DOM elements to instruct JsPlumb that the given vertex is
 * not draggable.
 * @group DOM Attributes
 * @category Nodes and groups
 */
export declare const ATTRIBUTE_NOT_DRAGGABLE = "data-jtk-not-draggable";
/**
 * Written by the Surface when `elementsDraggable` is provided as a constructor option. The value of this attribute will match
 * what you provide for `elementsDraggable`, but it's really only of any use if you set it to `false`, as `true` is the default.
 * @internal
 */
export declare const ATTRIBUTE_ELEMENTS_DRAGGABLE = "data-jtk-elements-draggable";
export declare const ATTRIBUTE_TABINDEX = "tabindex";
export declare const ATTRIBUTE_SCOPE = "data-jtk-scope";
export declare const ATTRIBUTE_SCOPE_PREFIX: string;
export declare const CHECK_CONDITION = "checkCondition";
export declare const CHECK_DROP_ALLOWED = "checkDropAllowed";
export declare const IS_DETACH_ALLOWED = "isDetachAllowed";
export declare const INTERCEPT_BEFORE_DRAG = "beforeDrag";
export declare const INTERCEPT_BEFORE_DROP = "beforeDrop";
export declare const INTERCEPT_BEFORE_DETACH = "beforeDetach";
export declare const INTERCEPT_BEFORE_START_DETACH = "beforeStartDetach";
export declare const SELECTOR_MANAGED_ELEMENT: string;
export declare const ERROR_SOURCE_ENDPOINT_FULL = "Cannot establish connection: source endpoint is full";
export declare const ERROR_TARGET_ENDPOINT_FULL = "Cannot establish connection: target endpoint is full";
export declare const ERROR_SOURCE_DOES_NOT_EXIST = "Cannot establish connection: source does not exist";
export declare const ERROR_TARGET_DOES_NOT_EXIST = "Cannot establish connection: target does not exist";
export declare const KEY_CONNECTION_OVERLAYS = "connectionOverlays";
/**
 * @internal
 */
export declare const EVENT_INTERNAL_ANCHOR_CHANGED = "internal.anchor:changed";

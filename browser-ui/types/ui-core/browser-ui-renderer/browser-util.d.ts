import { jsPlumbDOMElement } from './element-facade';
import { ElementAttributes } from "./svg-util";
import { PointXY } from "../../core/util";
import { BrowserElement } from "./util";
export declare function matchesSelector(el: jsPlumbDOMElement, selector: string, ctx?: Element): boolean;
/**
 * Consume the given event, using `stopPropagation()` if present or `returnValue` if not, and optionally
 * also calling `preventDefault()`.
 * @param e Event to consume
 * @param doNotPreventDefault Defaults to false, meaning preventDefault() will be invoked on the event. Set to true if you do not wish for that to happen.
 * @group Utility Functions
 */
export declare function consume(e: Event, doNotPreventDefault?: boolean): void;
/**
 *
 * @internal
 * @param el
 * @param selector
 * @param container
 * @param matchOnElementAlso
 */
export declare function findParent(el: jsPlumbDOMElement, selector: string, container: Element, matchOnElementAlso: boolean): jsPlumbDOMElement;
/**
 * Find all the parent elements of the given element that match the selector.
 * @internal
 * @param el
 * @param selector
 * @param container
 */
export declare function findParents(el: jsPlumbDOMElement, selector: string, container?: Element): Array<jsPlumbDOMElement>;
/**
 *
 * @internal
 * @param e
 */
export declare function getEventSource(e: Event): jsPlumbDOMElement;
/**
 *
 * @internal
 * @param el
 */
export declare function isNodeList(el: any): el is NodeListOf<BrowserElement>;
/**
 *
 * @internal
 * @param el
 */
export declare function isArrayLike(el: any): el is ArrayLike<BrowserElement>;
/**
 *
 * @internal
 * @param el
 */
export declare function getClass(el: BrowserElement): string;
/**
 *
 * @internal
 * @param el
 * @param clazz
 */
export declare function addClass(el: BrowserElement | NodeListOf<BrowserElement>, clazz: string): void;
/**
 *
 * @internal
 * @param el
 * @param clazz
 */
export declare function hasClass(el: BrowserElement, clazz: string): boolean;
/**
 *
 * @internal
 * @param el
 * @param clazz
 */
export declare function removeClass(el: BrowserElement | NodeListOf<BrowserElement>, clazz: string): void;
/**
 *
 * @internal
 * @param el
 * @param clazz
 */
export declare function toggleClass(el: BrowserElement | NodeListOf<BrowserElement>, clazz: string): void;
/**
 *
 * @internal
 * @param ctx
 * @param spec
 */
export declare function getSelector(ctx: string | BrowserElement, spec?: string): ArrayLike<jsPlumbDOMElement>;
/**
 *
 * @internal
 * @param tag
 * @param style
 * @param clazz
 * @param atts
 */
export declare function createElement(tag: string, style?: Record<string, any>, clazz?: string, atts?: Record<string, string>): jsPlumbDOMElement;
/**
 *
 * @internal
 * @param ns
 * @param tag
 * @param style
 * @param clazz
 * @param atts
 */
export declare function createElementNS(ns: string, tag: string, style?: Record<string, any>, clazz?: string, atts?: ElementAttributes): jsPlumbDOMElement;
/**
 * Gets the position of the given element relative to the browser viewport's origin. This method is safe for
 * both HTML and SVG elements.
 * @param el
 * @internal
 */
export declare function offsetRelativeToRoot(el: Element, doNotRound?: boolean): PointXY;
/**
 *
 * @internal
 */
export declare enum ElementTypes {
    SVG = "SVG",
    HTML = "HTML"
}
/**
 *
 * @internal
 */
export type ElementType = keyof typeof ElementTypes;
/**
 *
 * @internal
 * @param el
 */
export declare function getElementType(el: Element): ElementType;
/**
 *
 * @internal
 * @param el
 */
export declare function isSVGElement(el: Element): boolean;

import { BrowserJsPlumbInstance } from "./browser-jsplumb-instance";
import { BrowserElement } from "./util";
import { PointXY, Size } from "../../core/util";
/**
 * @internal
 */
export declare const ATTRIBUTE_TRANSFORM = "transform";
/**
 * Gets the size of the element, which is calculated in various different ways depending on what sort of element is
 * passed in. This method is the one we use most often.
 * padding et
 * @param el
 * @internal
 */
export declare function getElementSize(el: Element, zoom: number): Size;
/**
 * Gets the "internal" size of the element. This method is a bit niche and differs only from getElementSize in that
 * when the given element is an HTML element we use its `clientWidth` and `clientHeight` properties instead
 * of its `offsetWidth` and `offsetHeight`. For other element types - svg, g - we use the same approach as
 * that which getElementSize does for those elements.
 * @param el
 * @param instance
 * @internal
 */
export declare function getElementInternalSize(el: Element, instance: BrowserJsPlumbInstance): Size;
/**
 *
 * @internal
 * @param el
 */
export declare function getPosition(el: Element): PointXY;
/**
 * Sets the absolute position of the given element, taking into account whether the element is an HTML element, an SVG
 * element, or an SVG `g` element.
 * @param el
 * @param p
 * @internal
 */
export declare function setPosition(el: Element, p: PointXY): void;
/**
 * Sets the position of the given element in the X axis.
 * @param el
 * @param x
 * @internal
 */
export declare function setXPosition(el: Element, x: number): void;
/**
 * Sets the position of the given element in the Y axis.
 * @param el
 * @param y
 * @internal
 */
export declare function setYPosition(el: Element, y: number): void;
/**
 * Gets the size of the element, which is calculated in various different ways depending on what sort of element is
 * passed in. This method is the one we use most often. Note that for SVG elements we not only set `width` and `height` attributes,
 * we also update the element's style.
 * padding et
 * @param el
 * @param w
 * @param h
 * @internal
 */
export declare function setElementSize(el: BrowserElement, w: number, h: number): void;
/**
 * Sets the position and size of the given element. This method is equivalent to first calling `setAbsolutePosition` and then `setSize` on
 * the given element.
 * @param element
 * @param origin
 * @param size
 * @internal
 */
export declare function setBoundingRect(element: BrowserElement, origin: PointXY, size: Size): void;
/**
 * Gets the size of this element, in container coordinates. Note that we divide the size values from
 * getBoundingClientRect by the current zoom, as getBoundingClientRect() returns values that
 * correspond to what the user sees.
 * @param el
 * @internal
 */
export declare function getBoundingClientRectElementSize(el: Element, zoom: number): Size;
/**
 * Gets the position of this element with respect to the container's origin, in container coordinates.
 *
 * Previously, drag handlers would use getOffset method from the underlying instance but as part of updating the code
 * to support dragging SVG elements this method, using getBoundingClientRect, has been introduced. Ideally this
 * method would be what all the positioning code uses, but there are a few edge cases, particularly
 * involving scrolling, that need to be investigated.
 *
 * Note that we divide the position coords by the current zoom, as getBoundingClientRect() returns values that
 * correspond to what the user sees.
 *
 * Note also that currently this method fails when an element is rotated, as getBoundingClientRect() returns the
 * rotated bounds. In fact "fails" is perhaps not precise: it fails at behaving the way the previous getOffset method
 * worked, but depending on the use case, it may be desirable to get the rotated bounds. Currently this method is used
 * by endpoint drag code, in which we know the elements are not rotated.
 *
 * @param el
 * @internal
 */
export declare function getElementPosition(el: Element, instance: BrowserJsPlumbInstance): {
    x: number;
    y: number;
};
/**
 * Gets the offset width and offset height of the given element. Not safe for SVG elements. This method was previously
 * exported as `size` but has been renamed in order to reflect the fact that it uses offsetWidth and offsetHeight,
 * which are not set on SVG elements.
 * @param el
 * @internal
 */
export declare function getOffsetSize(el: Element): Size;
/**
 * gets the element's "client" size, that which is reported by the `clientWidth` and `clientHeight` properties.
 * @param el
 * @internal
 */
export declare function getClientSize(el: HTMLElement): Size;
/**
 * Gets the position of the given element as calculated by reading its offsetLeft and offsetTop properties.
 * @param el
 * @internal
 */
export declare function getOffsetPosition(el: any): PointXY;
/**
 *
 * @internal
 * @param el
 * @param p
 */
export declare function setOffsetPosition(el: HTMLElement, p: PointXY): void;
/**
 * Gets the position of the given element as calculated by reading its `left` and `top` from it style
 * @param el
 * @internal
 */
export declare function getAbsolutePosition(el: any): PointXY;
/**
 *
 * @internal
 * @param el
 */
export declare function getSvgXYPosition(el: Element): PointXY;
/**
 * Sets the position of the given element by writing values to its `x` and `y` attributes.
 * @param el
 * @param p
 * @internal
 */
export declare function setSvgXYPosition(el: Element, p: PointXY): void;
/**
 * Gets the size of an svg element by reading its `width` and `height` properties.
 * @param el
 * @internal
 */
export declare function getSvgWidthHeightSize(el: SVGElement): Size;
/**
 * Gets the size of an svg element by reading width and height from the result of calling getBBox() on the element.
 * Note that this method will report to you the size of the box that encompasses all of the child elements of this element,
 * meaning it does not necessarily provide the same result as `getSvgWidthHeightSize`. An example of this is when you're using
 * an SVG container in a surface: the width/height are set to 50x50, and that's what getSvgWidthHeightSize would report, but this
 * method would report measurements that encompass all of the children. This method is used by the getBoundingBoxSize method,
 * currently called by the `FixedLayer` class when positioning elements.
 * @param el
 * @internal
 */
export declare function getSvgBoundingBoxSize(el: SVGElement): Size;
/**
 * Returns the position of the given element as calculated by reading its `translate` attribute (or style property?).
 * @internal
 * @param el
 */
export declare function getSvgTranslatePosition(el: SVGElement): PointXY;
/**
 *
 * @internal
 * @param el
 * @param p
 */
export declare function setSvgTranslatePosition(el: SVGElement, p: PointXY): void;

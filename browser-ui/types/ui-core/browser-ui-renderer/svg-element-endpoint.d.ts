import { BrowserJsPlumbInstance, EndpointHelperFunctions } from "./browser-jsplumb-instance";
import { EndpointRepresentation } from "../core/endpoint/endpoint-representation";
import { PaintStyle } from "../common/index";
/**
 * @internal
 */
export interface SvgEndpointRepresentation<C> extends EndpointRepresentation<C> {
    node?: SVGElement;
    canvas?: SVGElement;
    cssClass?: string;
}
/**
 * Superclass for endpoint renderers that use an `svg` element wrapped in a `div` in the DOM.
 * Type specific subclasses are expected to implement a `makeNode` and `updateNode` method,
 * which respectively create the type-specific elements, and update them at paint time.
 */
export declare abstract class SvgEndpoint<C> {
    static getEndpointElement<C>(instance: BrowserJsPlumbInstance, ep: SvgEndpointRepresentation<C>): SVGElement;
    static paint<C>(ep: SvgEndpointRepresentation<C>, handlers: EndpointHelperFunctions<any>, paintStyle: PaintStyle): void;
}

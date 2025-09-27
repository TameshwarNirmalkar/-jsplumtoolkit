import { Endpoint } from "../endpoint/endpoint";
import { JsPlumbInstance } from "../core";
import { AnchorRecord, AnchorSpec, LightweightAnchor, Orientation } from "./definitions";
import { Size } from "../../../core/util";
/**
 * @internal
 */
export declare class LightweightFloatingAnchor implements LightweightAnchor {
    instance: JsPlumbInstance;
    element: Element;
    isFloating: boolean;
    isContinuous: false;
    isDynamic: false;
    locations: Array<AnchorRecord>;
    currentLocation: number;
    locked: boolean;
    cssClass: string;
    timestamp: string;
    type: string;
    id: string;
    orientation: Orientation;
    size: Size;
    constructor(instance: JsPlumbInstance, ep: Endpoint<Element>, element: Element, elementId: string);
    private _updateOrientationInRouter;
    /**
     * notification the endpoint associated with this anchor is hovering
     * over another anchor; we want to assume that anchor's orientation
     * for the duration of the hover.
     */
    over(endpoint: Endpoint<Element>): void;
    /**
     * notification the endpoint associated with this anchor is no
     * longer hovering over another anchor; we should resume calculating
     * orientation as we normally do.
     */
    out(): void;
}
/**
 * @internal
 * @param type
 * @param locations
 * @param params
 * @private
 */
export declare function _createAnchor(type: string, locations: Array<AnchorRecord>, params: Record<string, any>): LightweightAnchor;
export declare function createFloatingAnchor(instance: JsPlumbInstance, ep: Endpoint<Element>, element: Element, elementId: string): LightweightFloatingAnchor;
/**
 * @internal
 * @param spec
 */
export declare function makeLightweightAnchorFromSpec(spec: AnchorSpec | Array<AnchorSpec>): LightweightAnchor;

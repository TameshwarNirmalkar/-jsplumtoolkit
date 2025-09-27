import { ArrowOverlay } from "./arrow-overlay";
import { JsPlumbInstance } from "../core";
import { Overlay } from "./overlay";
import { ArrowOverlayOptions } from "../../common/overlay";
import { Connection } from "../connector/connection-impl";
/**
 * Draws a diamond. Internally this is an arrow overlay with a `foldback` point
 * set to 2 times the arrow's length.
 * @group Overlays
 * @category Arrow
 */
export declare class DiamondOverlay extends ArrowOverlay {
    instance: JsPlumbInstance;
    static type: string;
    type: string;
    constructor(instance: JsPlumbInstance, component: Connection<any>, p: ArrowOverlayOptions);
}
export declare function isDiamondOverlay(o: Overlay): o is DiamondOverlay;

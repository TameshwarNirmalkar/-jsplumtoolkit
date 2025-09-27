import { Overlay } from "./overlay";
import { JsPlumbInstance } from "../core";
import { LabelOverlayOptions } from "../../common/overlay";
import { Connection } from "../connector/connection-impl";
import { Size } from "../../../core/util";
/**
 * An overlay that draws some text. By default this overlay will use an HTML
 * element, and that element's parent will be the surface canvas. You can set
 * `useHTMLElement:false` in the options if you want the overlay to use an SVG element
 * instead - this is a choice you might make if you had a UI that you wanted to
 * export to SVG.
 * @group Overlays
 * @category Label
 */
export declare class LabelOverlay<E = any> extends Overlay<E> {
    instance: JsPlumbInstance;
    component: Connection<E>;
    label: string | Function;
    labelText: string;
    static type: string;
    type: string;
    cachedDimensions: Size;
    useHTMLElement: boolean;
    constructor(instance: JsPlumbInstance, component: Connection<E>, p: LabelOverlayOptions);
    getLabel(): string;
    setLabel(l: string | Function): void;
    getDimensions(): Size;
    updateFrom(d: any): void;
}
export declare function isLabelOverlay(o: Overlay): o is LabelOverlay;

import { Overlay } from "./overlay";
import { JsPlumbInstance } from "../core";
import { ArrowOverlayOptions } from "../../common/overlay";
import { PaintStyle } from "../../common/paint-style";
import { Connector } from "../../common/connector";
import { Connection } from "../connector/connection-impl";
import { PointXY, Size } from "../../../core/util";
/**
 * Draws an arrow overlay. You can set the width/length of the overlay, as well
 * as the "foldback" point.
 * @group Overlays
 * @category Arrow
 */
export declare class ArrowOverlay extends Overlay {
    instance: JsPlumbInstance;
    component: Connection<any>;
    width: number;
    length: number;
    foldback: number;
    direction: number;
    location: number;
    paintStyle: PaintStyle;
    static type: string;
    type: string;
    cachedDimensions: Size;
    constructor(instance: JsPlumbInstance, component: Connection<any>, p: ArrowOverlayOptions);
    draw(connector: Connector, currentConnectionPaintStyle: PaintStyle, absolutePosition?: PointXY): any;
    updateFrom(d: any): void;
}
/** @internal */
export declare function isArrowOverlay(o: Overlay): o is ArrowOverlay;

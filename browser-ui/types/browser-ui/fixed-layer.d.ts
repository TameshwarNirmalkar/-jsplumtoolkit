import { PanZoom } from "./pan-zoom";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { PointXY } from "../core/util";
export type FixedElement = {
    el: BrowserElement;
    left: boolean;
    top: boolean;
    pos: PointXY;
    alignX: FixedElementHorizontalAlignment;
    alignY: FixedElementVerticalAlignment;
    currentPosition: PointXY;
    requestedPosition: PointXY;
    id?: string;
};
declare const FixLeft = "left";
declare const FixTop = "top";
export type FixedElementConstraint = typeof FixLeft | typeof FixTop;
export type FixedElementConstraints = {
    [FixLeft]?: boolean;
    [FixTop]?: boolean;
    alignX?: FixedElementHorizontalAlignment;
    alignY?: FixedElementVerticalAlignment;
};
export declare enum FixedElementHorizontalAlignments {
    left = "left",
    right = "right"
}
export declare enum FixedElementVerticalAlignments {
    top = "top",
    bottom = "bottom"
}
export type FixedElementHorizontalAlignment = keyof typeof FixedElementHorizontalAlignments;
export type FixedElementVerticalAlignment = keyof typeof FixedElementVerticalAlignments;
/**
 * @internal
 */
export declare class FixedLayer {
    panZoom: PanZoom;
    fixedElements: Record<string, FixedElement>;
    constructor(panZoom: PanZoom);
    private _findRequestedPosition;
    private _fixElements;
    pan(): void;
    append(el: Element, pos: PointXY, constraints?: FixedElementConstraints, id?: string): FixedElement;
    /**
     * @internal
     * @param el
     */
    remove(el: Element): void;
    destroy(): void;
}
export {};

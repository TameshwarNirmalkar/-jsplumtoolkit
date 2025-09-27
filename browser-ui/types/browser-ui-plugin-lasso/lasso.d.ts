import { Surface } from "../browser-ui/surface";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { PointXY, Size } from "../core/util";
/**
 * @internal
 */
export interface LassoOptions {
    canvas: Element;
    onStart?: (origin: PointXY, shiftKey: boolean, e: MouseEvent) => any;
    onEnd?: (visibleOrigin: PointXY, size: Size) => any;
    onSelect?: (o: PointXY, s: Size, axesPositive: [boolean, boolean], shiftKey: boolean, lassoContent?: BrowserElement) => any;
    /**
     * Will be invoked if the user does mousedown then mouseup without moving in between. Used by the vertex drawing plugin
     * @param p
     * @param e
     */
    onClick?: (p: PointXY, e: MouseEvent) => any;
    invert?: boolean;
    surface: Surface;
    filter?: ((e: MouseEvent) => boolean) | string;
    cssClass?: string;
    /** optionally users of the lasso can impose a grid on its movement. used internally by the vertex drawing plugin. */
    mapToGrid?: (p: PointXY) => PointXY;
    /**
     * Optional method that can return an element to inject as the lasso's child.
     * @private
     */
    generateLassoContent?: (origin: PointXY, e: MouseEvent) => BrowserElement;
}
export declare class Lasso {
    visibleOrigin: PointXY;
    size: Size;
    _generateLassoContent: (origin: PointXY, e: MouseEvent) => BrowserElement;
    el: HTMLElement;
    masks: Record<string, HTMLElement>;
    origin: PointXY;
    onStart: (origin: PointXY, shiftKey: boolean, e: MouseEvent) => any;
    onEnd: (visibleOrigin: PointXY, size: Size) => any;
    onSelect: (o: PointXY, s: Size, axesPositive: [boolean, boolean], shiftKey: boolean, lassoContent?: BrowserElement) => any;
    onClick: (p: PointXY, e: MouseEvent) => any;
    down: boolean;
    moving: boolean;
    invert: boolean;
    surface: Surface;
    private _filter;
    private eventManager;
    private mapToGrid;
    downListener: Function;
    upListener: Function;
    moveListener: Function;
    downEvent: string;
    upEvent: string;
    moveEvent: string;
    enabled: boolean;
    _generatedLassoContent: BrowserElement;
    constructor(options: LassoOptions);
    private _prepareFilter;
    private _position;
    private _setVisible;
    private _mapPoint;
    private _downListener;
    private _moveListener;
    private _upListener;
    private _createMasks;
    /**
     * Returns whether or not the lasso is active.
          * @returns true if active, false otherwise.
     */
    isActive(): boolean;
    /**
     * Sets whether or not the lasso responds to mouse events.
          * @param e Enabled state.
     */
    setEnabled(e: boolean): void;
}

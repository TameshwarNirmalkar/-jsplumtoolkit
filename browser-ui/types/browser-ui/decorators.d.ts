import { Surface } from "./surface";
import { BoundingBox, Constructable, Extents } from "../ui-core/util/util";
import { AbstractLayoutAdapter } from "../core/layout/abstract-layout-adapter";
import { AbstractLayout } from "../core/layout/abstract-layout";
import { JsPlumbToolkit } from "../core/toolkit";
import { FixedElement, FixedElementConstraints } from "./fixed-layer";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { PointXY } from "../core/util";
export declare enum AppendedElementHorizontalAlignmentValues {
    right = "right",
    left = "left"
}
export declare enum AppendedElementVerticalAlignmentValues {
    top = "top",
    bottom = "bottom"
}
export type AppendedElementHorizontalAlignment = keyof typeof AppendedElementHorizontalAlignmentValues;
export type AppendedElementVerticalAlignment = keyof typeof AppendedElementVerticalAlignmentValues;
export type AppendedElementAlignments = {
    alignX?: AppendedElementHorizontalAlignment;
    alignY?: AppendedElementVerticalAlignment;
};
/**
 * Parameters for a decorator
 * @public
 */
export type DecorateParams = {
    surface: Surface;
    adapter: AbstractLayoutAdapter<BrowserElement>;
    layout: AbstractLayout<any>;
    setAbsolutePosition: (el: BrowserElement, xy: PointXY) => void;
    toolkit: JsPlumbToolkit;
    bounds: Extents;
    positions: Map<string, PointXY>;
    fixElement: (el: BrowserElement, pos: PointXY, constraints?: FixedElementConstraints, id?: string) => FixedElement;
    floatElement: (el: BrowserElement, pos: PointXY) => void;
    appendElement: (el: BrowserElement, pos: PointXY, alignment?: AppendedElementAlignments) => void;
};
/**
 * options passed to the `reset` method on a Decorator.
 */
export type DecorateResetParams = {
    /**
     * Removes the given element from the canvas.
     * @param el
     */
    remove: (el: BrowserElement) => any;
};
/**
 * Base interface for the methods a decorator needs to provide.
 * @public
 */
export interface IDecorator<T> {
    /**
     * This method is invoked when the Toolkit's graph is cleared. You may or may not want to do anything in response to that -
     * one option is to call `clear()` on the decorator to remove its elements.
     * @param params
     */
    reset(params: DecorateResetParams): void;
    decorate(params: DecorateParams): void;
    id?: string;
    /**
     * When true, indicates that this Decorator updates its associated elements incrementally with each call. When false, the
     * surface will clear everything associated with this decorator prior to invoking `decorate`. The default value for this is false,
     * meaning the surface will clear everything prior to calling `decorate`.
     */
    incremental?: boolean;
}
/**
 * Superclass for decorators. You should extend this class when you create a decorator.
 *
 * @public
 */
export declare abstract class Decorator implements IDecorator<BrowserElement> {
    protected adapter: Surface;
    protected container: BrowserElement;
    id: string;
    protected constructor(params: Record<string, any>, adapter: Surface, container: BrowserElement, id: string);
    abstract incremental: boolean;
    abstract reset(params: DecorateResetParams): void;
    abstract decorate(params: DecorateParams): void;
    fixedElements: Set<FixedElement>;
    floatedElements: Set<{
        el: BrowserElement;
        constraints: Record<string, any>;
        pos: PointXY;
    }>;
    appendedElements: Set<{
        el: BrowserElement;
        constraints: Record<string, any>;
        pos: PointXY;
    }>;
    getFixedElement(id: string): FixedElement;
    getBounds(): BoundingBox;
    /**
     * Removes all elements added by this decorator.
     */
    clear(): void;
}
/**
 * Created internally when a decorator is passed in as an object to a render call. You do not need to create these manually.
 * @internal
 */
export declare class SyntheticDecorator extends Decorator {
    private methods;
    incremental: boolean;
    constructor(methods: IDecorator<BrowserElement>, params: Record<string, any>, adapter: Surface, container: BrowserElement, id: string, incremental?: boolean);
    decorate(params: DecorateParams): void;
    reset(params: DecorateResetParams): void;
}
/**
 * Decorator factory. Call `register` to add a new decorator type.
 * @group Factory Methods
 */
export declare const Decorators: {
    /**
     * @internal
     */
    get: (name: string, params: Record<string, any>, adapter: Surface, container: Element, id: string) => Decorator;
    /**
     * Register a decorator type, which you can then reference by name.
     * @param name
     * @param dec
     * @public
     */
    register: (name: string, dec: Constructable<Decorator>) => void;
};

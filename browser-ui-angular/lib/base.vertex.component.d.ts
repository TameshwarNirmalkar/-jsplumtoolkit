import { ChangeDetectorRef, OnInit } from "@angular/core";
import { ObjectData, Node, JsPlumbToolkit, Surface, BrowserElement } from "@jsplumbtoolkit/browser-ui";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Nodes and Groups. You should not extend this
 * component - you should extend {@link BaseNodeComponent} or {@link BaseGroupComponent}.
 * @group Components
 */
export declare abstract class BaseVertexComponent<T extends Node, O = ObjectData> implements OnInit {
    /**
     * Data object for the vertex
     * @public
     */
    obj: O;
    /**
     * Underlying Toolkit. JsPlumb sets this.
     * @internal
     */
    toolkit: JsPlumbToolkit;
    /**
     * Underlying Surface. JsPlumb sets this.
     * @internal
     */
    surface: Surface;
    /**
     * Underlying model object. JsPlumb sets this.
     * @internal
     */
    modelObject: T;
    /**
     * @internal
     */
    _el: BrowserElement;
    /**
     * @internal
     */
    changeDetectorRef: ChangeDetectorRef;
    /**
     * This signal represents the underlying data for the vertex this component represents.
     */
    readonly objSignal: import("@angular/core").WritableSignal<O>;
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit(): void;
    /**
     * Gets the vertex that this component represents.
     * @public
     */
    getVertex(): T;
    /**
     * Subclasses should implement to return the appropriate vertex type.
     * @private
     * @internal
     */
    abstract _getVertex(): T;
    /**
     * @internal
     */
    ngOnDestroy(): void;
    /**
     * Removes the vertex this component represents from the data model, which will cause this component to be cleaned up.
     * @public
     */
    removeVertex(): void;
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type: string, data: ObjectData): void;
    /**
     * Shortcut method to update the current data backing this vertex, for convenience.
     * @param data
     * @public
     */
    updateVertex(data: ObjectData): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BaseVertexComponent<any, any>, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BaseVertexComponent<any, any>>;
}

import { ObjectData, Port, Node, Group } from "@jsplumbtoolkit/browser-ui";
import { ChangeDetectorRef, ElementRef, OnInit } from "@angular/core";
import { BaseVertexComponent } from "./base.vertex.component";
import * as i0 from "@angular/core";
/**
 * The base class for components used to render ports. You must extend this component if you use a component for rendering
 * ports. Your extension of this component needs to declare a constructor that takes an `ElementRef`. When you call the port
 * component you need to pass the port's backing data as `obj` and its parent node/group component as `parent`.
 *
 * Note that you cannot mix this and {@link LegacyBaseNodeComponent}. This component expects its parent to be a {@link BaseNodeComponent} or
 * {@link BaseGroupComponent}.
 *
 * Note also that if you implement `ngOnInit` or `ngAfterViewInit` you must call the superclass implementation from within your
 * method implementation.
 *
 * @group Components
 */
export declare class BasePortComponent<O = ObjectData> implements OnInit {
    el: ElementRef;
    /**
     * Declare a class-level handler for JsPlumb's port update event.  This is necessary in order to maintain the `this` reference correctly, and to be able to unbind the handler when this component is destroyed.
     * @internal
     */
    private _signalBinder;
    /**
     * This signal represents the underlying data for the vertex this component represents.
     * @public
     */
    readonly objSignal: import("@angular/core").WritableSignal<O>;
    /**
     * Listens for an update event on the Toolkit. When the updated vertex's ID matches this component's vertex's id, we set a new value on `objSignal`.
     * @param n
     * @internal
     */
    private _signalBinding;
    /**
     * Parent node (or group) component. Required.
     * @public
     */
    parent: BaseVertexComponent<Node | Group>;
    /**
     * Data object for the port. Required.
     * @public
     */
    obj: O;
    /**
     * @internal
     */
    changeDetectorRef: ChangeDetectorRef;
    /**
     * BasePortComponent requires an ElementRef to be passed in.
     * @public
     * @param el
     */
    constructor(el: ElementRef);
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit(): void;
    /**
     * Returns the Port backing this component.
     * @public
     */
    getPort(): Port;
    /**
     * Returns the ID of the port. This is the ID of the port on its node/group, not the unique id of the port
     * across the entire graph.
     * @public
     */
    getPortId(): string;
    /**
     * Updates the data for the port backing this component, redrawing the component.
     * @param data
     * @public
     */
    updatePort(data: ObjectData): void;
    /**
     * Removes the port backing this component from the data model and from the UI.
     * @public
     */
    removePort(): void;
    /**
     * @internal
     */
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BasePortComponent<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<BasePortComponent<any>, "jtk-base-port", never, { "parent": { "alias": "parent"; "required": false; }; "obj": { "alias": "obj"; "required": false; }; }, {}, never, never, false, never>;
}

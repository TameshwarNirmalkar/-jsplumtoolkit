import { ObjectData, Port } from "@jsplumbtoolkit/browser-ui";
import { ChangeDetectorRef, ElementRef } from "@angular/core";
import { LegacyBaseNodeComponent } from "./legacy-base-node-component";
import * as i0 from "@angular/core";
/**
 * The original base class for components used to render ports. You must extend this component if you use a component for rendering
 * ports and you are using a LegacyBaseNodeComponent. Your extension of this component needs to declare a constructor that takes an `ElementRef`. When you call the port
 * component you need to pass the port's backing data as `obj` and its parent node/group component as `parent`. Note that as of 6.60.0 this
 * component is deprecated and will not be available in 7.x. Use `BasePortComponent` now.
 * @group Deprecated
 * @deprecated
 */
export declare class LegacyBasePortComponent {
    el: ElementRef;
    /**
     * Parent node (or group) component. Required.
     * @public
     */
    parent: LegacyBaseNodeComponent;
    /**
     * Data object for the port. Required.
     * @public
     */
    obj: ObjectData;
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
     * Returns the Port backing this component.
     * @public
     */
    getPort(): Port;
    /**
     * Returns the ID of the port. This is the ID of the port on its node, not the unique id of the port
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
    static ɵfac: i0.ɵɵFactoryDeclaration<LegacyBasePortComponent, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<LegacyBasePortComponent, "jtk-base-port", never, { "parent": { "alias": "parent"; "required": false; }; "obj": { "alias": "obj"; "required": false; }; }, {}, never, never, false, never>;
}

import { ChangeDetectorRef, ElementRef } from "@angular/core";
import { Inspector, Base, Surface } from "@jsplumbtoolkit/browser-ui";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import * as i0 from "@angular/core";
/**
 * Base inspector component. You can extend this class and just use the `currentObj` and/or `currentType` members in your template for a simple
 * setup, or your subclass can manage its own more complicated state. This class will invoke `reset()` when there is
 * no selected object, and `refresh` when an object is selected.
 * @group Components
 */
export declare class InspectorComponent<T extends Base = Base> {
    /**
     * The object that is currently being inspected.
     */
    currentObj: T;
    /**
     * By default, this is the `type` of the current object. You can override `refresh` to implement more
     * sophisticated scenarios.
     */
    currentType: string;
    /**
     * The `objectType` of the current object - `Group`, `Node`, `Edge` or `Port`
     */
    currentObjectType: string;
    /**
     * ID of the Surface to attach to. Uses the default surface ID if you do not provide one.
     */
    surfaceId: string;
    /**
     * Whether or not to show a close button. Defaults to false.
     */
    showCloseButton: boolean;
    /**
     * @internal
     */
    inspector: Inspector;
    /**
     * @internal
     */
    changeDetector: ChangeDetectorRef;
    /**
     * @internal
     */
    $jsplumb: jsPlumbService;
    /**
     * The DOM element representing this component.
     * @internal
     */
    el: ElementRef<any>;
    surface: Surface;
    /**
     * @internal
     */
    ngAfterViewInit(): void;
    /**
     * The base implementation of this method sets the current object type from `objectType`, and it also sets the current
     * type to be the `type` of obj. You can override this
     * method to implement more sophisticated scenarios.
     * @param obj
     */
    refresh(obj: Base): void;
    /**
     * The base implementation of this method sets the current type to be an empty string. You can override this
     * method to implement more sophisticated scenarios.
     */
    reset(): void;
    /**
     * Invoked after an inspector update. You can override this method to update your UI if you need to.
     * @param surface
     */
    afterUpdate(surface: Surface): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectorComponent<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<InspectorComponent<any>, never, never, { "surfaceId": { "alias": "surfaceId"; "required": false; }; "showCloseButton": { "alias": "showCloseButton"; "required": false; }; }, {}, never, never, false, never>;
}

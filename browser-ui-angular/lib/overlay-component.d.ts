import { Edge, JsPlumbToolkit, ObjectData, Surface } from "@jsplumbtoolkit/browser-ui";
import { ChangeDetectorRef } from "@angular/core";
/**
 * Defines the type for an overlay that is represented by an angular component. Use this value in your views instead of
 * "Arrow", "Label" etc.
 * @group Components
 */
export declare const AngularComponentOverlayType = "AngularComponent";
/**
 * Defines an angular component that will act as an overlay. This interface exists largely for convenience; the code
 * will write the members of this interface onto any component it creates
 * @group Components
 */
export interface AngularOverlayComponent {
    toolkit: JsPlumbToolkit;
    surface: Surface;
    obj: ObjectData;
    edge: Edge;
}
/**
 * A base implementation of AngularOverlayComponent. You should extend this class if you use a component for an overlay;
 * if you do not extend this class be sure to inject a ChangeDetectorRef into your overlay component's constructor.
 * an `updateEdge` and a `removeEdge` method, as helpers.
 * @group Components
 */
export declare abstract class BaseAngularOverlayComponent implements AngularOverlayComponent {
    toolkit: JsPlumbToolkit;
    surface: Surface;
    obj: ObjectData;
    edge: Edge;
    /**
     * @internal
     */
    changeDetectorRef: ChangeDetectorRef;
    updateEdge(updates: ObjectData): void;
    removeEdge(): void;
}

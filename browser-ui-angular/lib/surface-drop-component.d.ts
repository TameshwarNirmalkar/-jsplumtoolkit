import { DataGeneratorFunction, GroupIdentifierFunction, Size, SurfaceDropManager, TypeGeneratorFunction, OnVertexAddedCallback, CanvasDropFilter } from "@jsplumbtoolkit/browser-ui";
import { ElementRef } from "@angular/core";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import * as i0 from "@angular/core";
/**
 * This directive provides a means for you to configure the ability to drag/drop nodes and groups from some part of your UI
 * into the canvas.
 * @group Components
 */
export declare class SurfaceDropComponent<T> {
    private el;
    private $jsplumb;
    constructor(el: ElementRef, $jsplumb: jsPlumbService);
    /**
     * CSS3 selector identifying the child elements of the the element on which this directive was declared that
     * act as drag sources. Optional; if omitted JsPlumb will use {@link DEFAULT_PALETTE_SELECTOR}.
     * @public
     */
    selector?: string;
    /**
     * ID of the surface to attach to. Only required if you have more than one surface in your UI.
     * @public
     */
    surfaceId?: string;
    /**
     * Function to use to generate an initial payload when the user starts to drag something from this component. Optional,
     * and if omitted JsPlumb will use a default data generator that extracts data values from any `data-jtk-***` attribute
     * on the element being dragged.
     * @public
     */
    dataGenerator?: DataGeneratorFunction<T>;
    /**
     * Optional function to use to determine the type of object that a user has just started dragging
     * @public
     */
    typeGenerator?: TypeGeneratorFunction<T>;
    /**
     * Optional function to use to determine if the object that is being dragged represents a group. If this function is present, and
     * returns true, then the drag object is considered to be a group. In all other cases the drag object is considered to
     * be a node.
     */
    groupIdentifier: GroupIdentifierFunction<T>;
    /**
     * Optional extra selector to use when dragging to identify parts of the surface's canvas that should be considered
     * whitespace. If you use a decorator, for instance, or have otherwise positioned elements on your canvas, these elements
     * will not by default be considered whitespace.
     */
    canvasSelector: string;
    /**
     * @internal
     */
    dropManager: SurfaceDropManager<T>;
    /**
     * Defaults to true. Allows items to be dropped onto edges in the canvas.
     */
    allowDropOnEdge: string;
    /**
     * Defaults to true. Allows items to be dropped onto groups in the canvas.
     */
    allowDropOnGroup: string;
    /**
     * Defaults to true. Allows items to be dropped onto whitespace.
     */
    allowDropOnCanvas: string;
    /**
     * Defaults to false. Allows items to be dropped onto nodes in the canvas. If this is true and an element is dropped onto a node, the
     * result is the same as if the element has been dropped onto whitespace.
     */
    allowDropOnNode: string;
    /**
     * Optional callback for when a new vertex has been added via this component.
     */
    onVertexAdded?: OnVertexAddedCallback;
    /**
     * Optional size to use for dragged elements.
     */
    dragSize?: Size;
    /**
     * Optional filter to test if objects may be dropped on the canvas. This method is invoked at the
     * start of a drag and is passed the candidate drag object's data.
     */
    canvasDropFilter?: CanvasDropFilter<T>;
    /**
     * @internal
     */
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SurfaceDropComponent<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<SurfaceDropComponent<any>, "[jsplumb-surface-drop]", never, { "selector": { "alias": "selector"; "required": false; }; "surfaceId": { "alias": "surfaceId"; "required": false; }; "dataGenerator": { "alias": "dataGenerator"; "required": false; }; "typeGenerator": { "alias": "typeGenerator"; "required": false; }; "groupIdentifier": { "alias": "groupIdentifier"; "required": false; }; "canvasSelector": { "alias": "canvasSelector"; "required": false; }; "allowDropOnEdge": { "alias": "allowDropOnEdge"; "required": false; }; "allowDropOnGroup": { "alias": "allowDropOnGroup"; "required": false; }; "allowDropOnCanvas": { "alias": "allowDropOnCanvas"; "required": false; }; "allowDropOnNode": { "alias": "allowDropOnNode"; "required": false; }; "onVertexAdded": { "alias": "onVertexAdded"; "required": false; }; "dragSize": { "alias": "dragSize"; "required": false; }; "canvasDropFilter": { "alias": "canvasDropFilter"; "required": false; }; }, {}, never, never, false, never>;
}

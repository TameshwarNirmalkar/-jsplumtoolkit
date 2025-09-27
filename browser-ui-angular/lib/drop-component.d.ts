import { ElementRef } from "@angular/core";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import { DataGeneratorFunction, DropManager, Edge, Group, Node, PointXY, Surface } from "@jsplumbtoolkit/browser-ui";
import * as i0 from "@angular/core";
/**
 * @internal
 */
export declare class DragDropComponent<T> {
    private el;
    private $jsplumb;
    constructor(el: ElementRef, $jsplumb: jsPlumbService);
    /**
     * CSS3 selector identifying the child elements of the the element on which this directive was declared that
     * act as drag sources. Optional; if omitted JsPlumb will use {@link DEFAULT_PALETTE_SELECTOR}.
     */
    selector?: string;
    /**
     * ID of the surface to attach to. Optional, only required if your UI has more than one surface.
     */
    surfaceId?: string;
    /**
     * Function to use to generate an initial payload when the user starts to drag something from this component. Optional,
     * and if omitted JsPlumb will use a default data generator that extracts data values from any `data-jtk-***` attributes
     * on the element being dragged.
     */
    dataGenerator?: DataGeneratorFunction<T>;
    /**
     * @internal
     */
    dropManager: DropManager<T>;
    onEdgeDrop: (surface: Surface, data: any, edge: Edge, positionOnSurface: PointXY, e: Element, evt: Event, pageLocation: PointXY) => any;
    onCanvasDrop: (surface: Surface, data: any, position: PointXY) => any;
    onDrop: (surface: Surface, data: any, target: Node | Group, position: PointXY, draggedElement: HTMLElement, e: Event) => any;
    canvasSelector: string;
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DragDropComponent<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<DragDropComponent<any>, "[jsplumb-drag-drop]", never, { "selector": { "alias": "selector"; "required": false; }; "surfaceId": { "alias": "surfaceId"; "required": false; }; "dataGenerator": { "alias": "dataGenerator"; "required": false; }; "onEdgeDrop": { "alias": "onEdgeDrop"; "required": false; }; "onCanvasDrop": { "alias": "onCanvasDrop"; "required": false; }; "onDrop": { "alias": "onDrop"; "required": false; }; "canvasSelector": { "alias": "canvasSelector"; "required": false; }; }, {}, never, never, false, never>;
}

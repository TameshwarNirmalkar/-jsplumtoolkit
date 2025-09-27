import { ElementRef, NgZone } from "@angular/core";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import { Group, Node } from "@jsplumbtoolkit/browser-ui";
import * as i0 from "@angular/core";
/**
 * A component that provides a miniview.
 * @group Components
 */
export declare class MiniviewComponent {
    private el;
    private $jsplumb;
    private ngZone;
    /**
     * Set this to false if you do not want the Miniview to set itself up inside a `runOutsideAngular` call. We do not recommend
     * this. When the Miniview setup is run inside Angular all of the event bindings from the surface's pan/zoom/drag handlers are piped
     * through Angular, causing change detection events, which can result in a performance hit. We've only added this in case there is
     * an unforeseen backwards compatibility issue in someone's app, but all of our testing of this change suggests that is unlikely.
     */
    runInsideAngular: boolean;
    /**
     * ID of the surface to attach the miniview to. Only required if you have more than one surface in your UI.
     * @public
     */
    surfaceId?: string;
    /**
     * Optional filter to determine whether or not include a given vertex in the miniview
     * @public
     */
    elementFilter?: (obj: Node | Group) => boolean;
    /**
     * Optional function to determine a `type` for each vertex, which is then written as an attribute onto the DOM element
     * representing the vertex in the miniview.
     * @public
     */
    typeFunction?: (obj: Node | Group) => string;
    /**
     * Whether or not to move miniview elements at the same time as their related surface element is being dragged. Defaults to true.
     */
    activeTracking?: boolean;
    /**
     * Defaults to true, meaning a click on a node/group in the miniview will cause that node/group to be centered in the related surface.
     */
    clickToCenter?: boolean;
    constructor(el: ElementRef, $jsplumb: jsPlumbService, ngZone: NgZone);
    /**
     * @internal
     */
    ngAfterViewInit(): void;
    /**
     * @internal
     */
    redraw(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MiniviewComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MiniviewComponent, "jsplumb-miniview", never, { "runInsideAngular": { "alias": "runInsideAngular"; "required": false; }; "surfaceId": { "alias": "surfaceId"; "required": false; }; "elementFilter": { "alias": "elementFilter"; "required": false; }; "typeFunction": { "alias": "typeFunction"; "required": false; }; "activeTracking": { "alias": "activeTracking"; "required": false; }; "clickToCenter": { "alias": "clickToCenter"; "required": false; }; }, {}, never, never, false, never>;
}

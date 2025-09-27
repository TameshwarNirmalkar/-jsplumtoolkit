import { ChangeDetectorRef, ComponentFactoryResolver, ComponentRef, ElementRef, EventEmitter, NgZone, ViewContainerRef } from "@angular/core";
import { JsPlumbToolkitOptions, PortUpdatedParams, Vertex, VertexUpdatedParams, Surface } from "@jsplumbtoolkit/browser-ui";
import { BrowserUIAngular, jsPlumbService } from "./jsplumbtoolkit-service";
import { AngularRenderOptions, AngularViewOptions } from "./common";
import { AngularOverlayComponent } from "./overlay-component";
import * as i0 from "@angular/core";
/**
 * Provides a component that manages a surface.
 * @group Components
 */
export declare class SurfaceComponent<VO extends AngularViewOptions = AngularViewOptions, RO extends AngularRenderOptions = AngularRenderOptions> {
    private el;
    private $jsplumb;
    private componentFactoryResolver;
    private viewContainerRef;
    private ngZone;
    private changeDetectorRef;
    /**
     * Set this to false if you do not want the Surface to set itself up inside a `runOutsideAngular` call. We do not recommend
     * this. When the Surface setup is run inside Angular all of the event bindings from the surface's pan/zoom/drag handlers are piped
     * through Angular, causing change detection events, which can result in a performance hit. We've only added this in case there is
     * an unforeseen backwards compatibility issue in someone's app, but all of our testing of this change suggests that is unlikely.
     * @public
     */
    runInsideAngular: boolean;
    /**
     * ID of the Toolkit to which to attach the surface. If you do not provide this a default value will be used. You only really need
     * to provide this if your page has more than one instance of JsPlumb.
     * @public
     */
    toolkitId?: string;
    /**
     * ID to use for the created surface. If you do not provide this a default value will be used. You only need to provide this if
     * you are rendering a JsPlumb instance to more than one surface.
     * @public
     */
    surfaceId?: string;
    /**
     * Options for the view - mappings of components and behaviour to model object types.
     * @public
     */
    view: VO;
    /**
     * Options for the underlying surface widget.
     * @public
     */
    renderParams: RO;
    /**
     * Optional parameters for the underlying Toolkit. These will be used only if the Toolkit instance with the given ID
     * has not yet been created somewhere else in the app.
     * @public
     */
    toolkitParams?: JsPlumbToolkitOptions;
    /**
     * Optional data to load after the view has been initialised.
     * @public
     */
    data?: Record<string, any>;
    /**
     * Optional url from which to load data after the view has been initialised.
     * @public
     */
    url?: string;
    /**
     * Output event emitter, for proxying events from vertex components.
     * @internal
     */
    vertexEvent: EventEmitter<{
        vertex: Vertex;
        event: string;
        payload: any;
        component: ComponentRef<any>;
    }>;
    /**
     * From 6.90.0 this component creates angular overlays using a new technique, which has been tested and appears to
     * work exactly like the previous method, but if you run into any issues you can set this to true to revert to the
     * way angular overlays were created prior to 6.90.0. The previous method for creating overlay components does not
     * work in Angular 18, though, so this flag is deprecated as we will not support this forever.
     * @public
     * @deprecated
     */
    useLegacyOverlayCreation: boolean;
    /**
     * @public
     */
    toolkit: BrowserUIAngular;
    /**
     * @public
     */
    surface: Surface;
    nodeUpdateFn: (a: any, e?: any) => any;
    groupUpdateFn: (a: any, e?: any) => any;
    portAddedFn: (a: any, e?: any) => any;
    portUpdateFn: (a: any, e?: any) => any;
    edgeUpdateFn: (a: any, e?: any) => any;
    edgeAddFn: (a: any, e?: any) => any;
    dataLoadEndFn: () => any;
    /**
     * map of overlays keyed by Connection id (NOT edge id). these are overlays that were added to connections as they were being
     * dragged, and so they didnt have an associated edge.
     * @internal
     */
    _uninitialisedOverlays: Map<string, Array<{
        componentRef: AngularOverlayComponent;
        createdComponent: ComponentRef<any>;
    }>>;
    /**
     * @internal
     * @param connectionId
     * @param componentRef
     * @param el
     */
    private _addUninitializedOverlay;
    constructor(el: ElementRef, $jsplumb: jsPlumbService, componentFactoryResolver: ComponentFactoryResolver, viewContainerRef: ViewContainerRef, ngZone: NgZone, changeDetectorRef: ChangeDetectorRef);
    /**
     * abstract out the difference in accessing nativeElement between angular 2 (first case) and angular 4/5 (second case)
     * @param component
     * @internal
     */
    getNativeElement(component: any): any;
    /**
     * on node/group update, store the new data in the view
     * @internal
     */
    nodeOrGroupUpdated(params: VertexUpdatedParams): void;
    /**
     * on port update, store the new data in the view
     * @internal
     */
    portUpdated(params: PortUpdatedParams): void;
    /**
     * on data load end, repaint everything on next tick.
     * @internal
     */
    dataLoadEnd(): void;
    /**
     * When an edge updated event is received, check for angular overlays, and if they have a change detector,
     * invoke it. Used with OnPush change detection.
     * @internal
     * @param params
     */
    private edgeUpdated;
    /**
     * This method is invoked when a connection is established in the UI (not in the model), meaning it has just been
     * dragged. If there were any angular overlays on the edge they will not have been initialised properly, due to there
     * not being an edge prior to the finalisation of the connection. This method sets the `edge` and `obj` values on
     * the overlay, and then invokes its change detector, if set.
     * @param p
     * @internal
     */
    private _edgeAdded;
    /**
    * @internal
    */
    ngOnInit(): void;
    /**
     *
     * @param view
     * @internal
     */
    private _processAngularOverlays;
    /**
     * @internal
     */
    ngAfterViewInit(): void;
    /**
     * @internal
     */
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SurfaceComponent<any, any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SurfaceComponent<any, any>, "jsplumb-surface", never, { "runInsideAngular": { "alias": "runInsideAngular"; "required": false; }; "toolkitId": { "alias": "toolkitId"; "required": false; }; "surfaceId": { "alias": "surfaceId"; "required": false; }; "view": { "alias": "view"; "required": false; }; "renderParams": { "alias": "renderParams"; "required": false; }; "toolkitParams": { "alias": "toolkitParams"; "required": false; }; "data": { "alias": "data"; "required": false; }; "url": { "alias": "url"; "required": false; }; "useLegacyOverlayCreation": { "alias": "useLegacyOverlayCreation"; "required": false; }; }, { "vertexEvent": "vertexEvent"; }, never, never, false, never>;
}

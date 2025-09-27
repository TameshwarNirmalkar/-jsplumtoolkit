import { Component, EventEmitter, Input, Output } from "@angular/core";
import { EVENT_EDGE_ADDED, EVENT_EDGE_UPDATED, EVENT_GROUP_UPDATED, EVENT_NODE_UPDATED, EVENT_PORT_ADDED, EVENT_PORT_UPDATED, extend, getsert, render, OVERLAY_TYPE_CUSTOM, isNode, EVENT_DATA_LOAD_END } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID, DEFAULT_ANGULAR_TOOLKIT_ID } from "./common";
import { AngularComponentOverlayType } from "./overlay-component";
import { DefaultNodeComponent } from './default-node-component';
import { DefaultGroupComponent } from './default-group-component';
import { BasePortComponent } from "./base.port.component";
import { LegacyBasePortComponent } from "./legacy-base-port-component";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * Provides a component that manages a surface.
 * @group Components
 */
export class SurfaceComponent {
    /**
     * @internal
     * @param connectionId
     * @param componentRef
     * @param el
     */
    _addUninitializedOverlay(connectionId, componentRef, createdComponent) {
        const overlays = getsert(this._uninitialisedOverlays, connectionId, () => []);
        overlays.push({ componentRef, createdComponent });
    }
    constructor(el, $jsplumb, componentFactoryResolver, viewContainerRef, ngZone, changeDetectorRef) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.componentFactoryResolver = componentFactoryResolver;
        this.viewContainerRef = viewContainerRef;
        this.ngZone = ngZone;
        this.changeDetectorRef = changeDetectorRef;
        /**
         * Set this to false if you do not want the Surface to set itself up inside a `runOutsideAngular` call. We do not recommend
         * this. When the Surface setup is run inside Angular all of the event bindings from the surface's pan/zoom/drag handlers are piped
         * through Angular, causing change detection events, which can result in a performance hit. We've only added this in case there is
         * an unforeseen backwards compatibility issue in someone's app, but all of our testing of this change suggests that is unlikely.
         * @public
         */
        this.runInsideAngular = false;
        /**
         * ID of the Toolkit to which to attach the surface. If you do not provide this a default value will be used. You only really need
         * to provide this if your page has more than one instance of JsPlumb.
         * @public
         */
        this.toolkitId = DEFAULT_ANGULAR_TOOLKIT_ID;
        /**
         * ID to use for the created surface. If you do not provide this a default value will be used. You only need to provide this if
         * you are rendering a JsPlumb instance to more than one surface.
         * @public
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * Output event emitter, for proxying events from vertex components.
         * @internal
         */
        this.vertexEvent = new EventEmitter();
        /**
         * From 6.90.0 this component creates angular overlays using a new technique, which has been tested and appears to
         * work exactly like the previous method, but if you run into any issues you can set this to true to revert to the
         * way angular overlays were created prior to 6.90.0. The previous method for creating overlay components does not
         * work in Angular 18, though, so this flag is deprecated as we will not support this forever.
         * @public
         * @deprecated
         */
        this.useLegacyOverlayCreation = false;
        /**
         * map of overlays keyed by Connection id (NOT edge id). these are overlays that were added to connections as they were being
         * dragged, and so they didnt have an associated edge.
         * @internal
         */
        this._uninitialisedOverlays = new Map();
    }
    /**
     * abstract out the difference in accessing nativeElement between angular 2 (first case) and angular 4/5 (second case)
     * @param component
     * @internal
     */
    getNativeElement(component) {
        return component.location.nativeElement.childNodes[0]; //(component._nativeElement || component.location.nativeElement).childNodes[0];
    }
    /**
     * on node/group update, store the new data in the view
     * @internal
     */
    nodeOrGroupUpdated(params) {
        let info = this.surface.getObjectInfo(params.vertex);
        if (info.el && info.el._jsPlumbNgComponent) {
            const component = info.el._jsPlumbNgComponent;
            component.obj = params.vertex.data;
            component.objSignal?.set(component.obj);
            if (component.changeDetectorRef) {
                component.changeDetectorRef.detectChanges();
            }
        }
    }
    /**
     * on port update, store the new data in the view
     * @internal
     */
    portUpdated(params) {
        let info = this.surface.getObjectInfo(params.port);
        if (info.el) {
            const component = info.el._jsPlumbNgComponent || info.el.parentNode._jsPlumbNgComponent;
            if (component && (component instanceof BasePortComponent || component instanceof LegacyBasePortComponent)) {
                component.obj = params.port.data;
                if (component.changeDetectorRef) {
                    component.changeDetectorRef.detectChanges();
                }
            }
        }
    }
    /**
     * on data load end, repaint everything on next tick.
     * @internal
     */
    dataLoadEnd() {
        setTimeout(() => {
            this.surface && this.surface.repaintEverything();
        }, 0);
    }
    /**
     * When an edge updated event is received, check for angular overlays, and if they have a change detector,
     * invoke it. Used with OnPush change detection.
     * @internal
     * @param params
     */
    edgeUpdated(params) {
        const connection = this.surface.getRenderedConnection(params.edge.id);
        if (connection) {
            for (let id in connection.overlays) {
                const canvas = connection.overlays[id].canvas;
                if (canvas && canvas._jsPlumbNgComponent && canvas._jsPlumbNgComponent.changeDetectorRef) {
                    canvas._jsPlumbNgComponent.changeDetectorRef.detectChanges();
                }
            }
        }
    }
    /**
     * This method is invoked when a connection is established in the UI (not in the model), meaning it has just been
     * dragged. If there were any angular overlays on the edge they will not have been initialised properly, due to there
     * not being an edge prior to the finalisation of the connection. This method sets the `edge` and `obj` values on
     * the overlay, and then invokes its change detector, if set.
     * @param p
     * @internal
     */
    _edgeAdded(p) {
        if (p.connection && p.addedByMouse) {
            const overlays = this._uninitialisedOverlays.get(p.connection.id);
            if (overlays) {
                overlays.forEach((c) => {
                    c.componentRef.obj = p.connection.edge.data;
                    c.componentRef.edge = p.connection.edge;
                    if (c.createdComponent.changeDetectorRef) {
                        setTimeout(() => {
                            c.createdComponent.changeDetectorRef.detectChanges();
                        }, 0);
                    }
                });
                this._uninitialisedOverlays.delete(p.connection.id);
            }
        }
    }
    /**
    * @internal
    */
    ngOnInit() {
        if (!this.toolkitId) {
            throw new Error("toolkitId attribute not specified on jsplumb-surface component");
        }
    }
    /**
     *
     * @param view
     * @internal
     */
    _processAngularOverlays(view) {
        const self = this;
        const edgeTypes = view.edges || {};
        for (let edgeTypeId in edgeTypes) {
            const edgeType = edgeTypes[edgeTypeId];
            if (edgeType.overlays != null) {
                edgeType.overlays = edgeType.overlays.map((o) => {
                    if (typeof o === "string") {
                        return o;
                    }
                    else {
                        const fo = o;
                        if (fo.type === AngularComponentOverlayType) {
                            const newSpec = extend(fo, {
                                type: OVERLAY_TYPE_CUSTOM
                            });
                            newSpec.options = newSpec.options || {};
                            newSpec.options.create = (c) => {
                                const el = document.createElement("div");
                                let createdComponent;
                                if (this.useLegacyOverlayCreation == true) {
                                    const componentFactory = self.componentFactoryResolver.resolveComponentFactory(newSpec.options.component);
                                    createdComponent = self.viewContainerRef.createComponent(componentFactory);
                                }
                                else {
                                    createdComponent = self.viewContainerRef.createComponent(newSpec.options.component);
                                }
                                // `_component` is for all versions from 2 -> 9. `instance` is when using 8+ and the Ivy compiler.
                                let angularOverlayComponent = (createdComponent._component || createdComponent.instance);
                                let nativeEl = createdComponent.location.nativeElement.childNodes[0];
                                el.appendChild(nativeEl);
                                el._jsPlumbNgComponent = angularOverlayComponent;
                                /*
                                  There was an issue with these angular overlays on edges that are being dragged: there is no edge
                                  when they are created, and so an error is thrown by the code that tries to get the edge's `obj`.
                                  this code here fixes that null pointer exception, and as long as a dragging edge is discarded and recreated
                                  this code should be fine. It does mean that the overlay wont necessarily paint correctly while dragging,
                                  but maybe we don't want this overlay while dragging anyway? Maybe there is room for some concept of
                                  overlays that are only visible when an edge has been finalised?
              
                                 */
                                const edgeId = c.parameters.edgeId;
                                if (edgeId != null) {
                                    const edge = self.toolkit.getEdge(edgeId);
                                    angularOverlayComponent.edge = edge;
                                    angularOverlayComponent.obj = edge.data;
                                }
                                else {
                                    angularOverlayComponent.obj = {};
                                    this._addUninitializedOverlay(c.id, angularOverlayComponent, createdComponent);
                                }
                                angularOverlayComponent.toolkit = self.toolkit;
                                angularOverlayComponent.surface = self.surface;
                                createdComponent.changeDetectorRef.detectChanges();
                                return el;
                            };
                            return newSpec;
                        }
                        else {
                            return fo;
                        }
                    }
                });
            }
        }
        return view;
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        const setup = () => {
            const self = this;
            const templateRenderer = {
                asynchronous: false,
                reactive: true,
                update: (el, data, v, renderer) => { },
                render: (directiveId, data, toolkit, objectType, surface, def, modelObject, node, eventInfo) => {
                    let component;
                    if (def.component == null) {
                        component = isNode(modelObject) ? DefaultNodeComponent : DefaultGroupComponent;
                    }
                    else {
                        component = def.component;
                    }
                    const componentFactory = self.componentFactoryResolver.resolveComponentFactory(component);
                    let createdComponent = self.viewContainerRef.createComponent(componentFactory);
                    // `_component` is for all versions from 2 -> 9. `instance` is when using 8+ and the Ivy compiler.
                    let _componentRef = createdComponent._component || createdComponent.instance;
                    _componentRef.obj = data || {};
                    _componentRef.toolkit = toolkit;
                    _componentRef.surface = surface;
                    _componentRef.modelObject = modelObject;
                    // populate any declared inputs from obj
                    componentFactory.inputs.forEach((pt) => {
                        const pv = _componentRef.obj[pt.propName];
                        if (pv != null) {
                            _componentRef[pt.propName] = pv;
                        }
                    });
                    componentFactory.outputs.forEach((pt) => {
                        _componentRef[pt.propName].subscribe(data => self.vertexEvent.emit({
                            vertex: modelObject,
                            event: pt.propName,
                            payload: data,
                            component: createdComponent
                        }));
                    });
                    // if angular def has 'inputs' set, set them on the component. this is different to the mechanism above, in which values are extracted from
                    // each node's backing data. here we inject values either as a string or from some arbitrary function.
                    if (def.inputs != null) {
                        for (let k in def.inputs) {
                            const v = def.inputs[k];
                            const value = typeof v == "string" ? v : v(modelObject);
                            _componentRef[k] = value;
                        }
                    }
                    createdComponent.changeDetectorRef.detectChanges();
                    // TODO ideally this should not be necessary
                    const nativeElement = self.getNativeElement(createdComponent);
                    _componentRef._el = nativeElement;
                    _componentRef._el._jsPlumbNgComponent = _componentRef;
                    _componentRef._el._ref = createdComponent; // we store _ref so we can call `destroy` on it later if the node is removed.
                    surface.vertexRendered(modelObject, nativeElement, def, eventInfo);
                },
                cleanupVertex: (objId, el) => {
                    el._ref && el._ref.destroy();
                    el.parentNode && el.parentNode.removeChild(el);
                },
                cleanupPort: (objId, el) => {
                    el._ref && el._ref.destroy();
                    el.parentNode && el.parentNode.removeChild(el);
                }
            };
            let toolkit = this.$jsplumb.getToolkit(this.toolkitId, this.toolkitParams);
            this.toolkit = toolkit;
            const view = this._processAngularOverlays(this.view || {});
            const renderParams = extend(this.renderParams || {}, {
                view: view
            });
            this.surface = render(toolkit, self.el.nativeElement.childNodes[0], templateRenderer, renderParams);
            this.$jsplumb.addSurface(this.surfaceId, this.surface);
            // ----------------
            this.nodeUpdateFn = this.nodeOrGroupUpdated.bind(this);
            toolkit.bind(EVENT_NODE_UPDATED, this.nodeUpdateFn);
            toolkit.bind(EVENT_PORT_ADDED, this.nodeUpdateFn);
            toolkit.bind(EVENT_GROUP_UPDATED, this.nodeUpdateFn);
            this.portUpdateFn = this.portUpdated.bind(this);
            toolkit.bind(EVENT_PORT_UPDATED, this.portUpdateFn);
            this.edgeUpdateFn = this.edgeUpdated.bind(this);
            toolkit.bind(EVENT_EDGE_UPDATED, this.edgeUpdateFn);
            this.edgeAddFn = this._edgeAdded.bind(this);
            this.surface.bind(EVENT_EDGE_ADDED, this.edgeAddFn);
            this.dataLoadEndFn = this.dataLoadEnd.bind(this);
            toolkit.bind(EVENT_DATA_LOAD_END, this.dataLoadEndFn);
            if (this.data) {
                this.toolkit.load({ data: this.data });
            }
            else if (this.url) {
                this.toolkit.load({ url: this.url });
            }
        };
        if (this.runInsideAngular) {
            setup();
        }
        else {
            this.ngZone.runOutsideAngular(() => setup());
        }
    }
    /**
     * @internal
     */
    ngOnDestroy() {
        this.$jsplumb.removeSurface(this.surfaceId, this.surface);
        this.toolkit.unbind(EVENT_NODE_UPDATED, this.nodeUpdateFn);
        this.toolkit.unbind(EVENT_GROUP_UPDATED, this.nodeUpdateFn);
        this.toolkit.unbind(EVENT_PORT_ADDED, this.nodeUpdateFn);
        this.toolkit.unbind(EVENT_PORT_UPDATED, this.portUpdateFn);
        this.toolkit.unbind(EVENT_EDGE_UPDATED, this.edgeUpdateFn);
        this.toolkit.unbind(EVENT_DATA_LOAD_END, this.dataLoadEndFn);
        this.surface.unbind(EVENT_EDGE_ADDED, this.edgeAddFn);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceComponent, deps: [{ token: i0.ElementRef }, { token: i1.jsPlumbService }, { token: i0.ComponentFactoryResolver }, { token: i0.ViewContainerRef }, { token: i0.NgZone }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: SurfaceComponent, selector: "jsplumb-surface", inputs: { runInsideAngular: "runInsideAngular", toolkitId: "toolkitId", surfaceId: "surfaceId", view: "view", renderParams: "renderParams", toolkitParams: "toolkitParams", data: "data", url: "url", useLegacyOverlayCreation: "useLegacyOverlayCreation" }, outputs: { vertexEvent: "vertexEvent" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-surface',
                    template: `<div></div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: i1.jsPlumbService }, { type: i0.ComponentFactoryResolver }, { type: i0.ViewContainerRef }, { type: i0.NgZone }, { type: i0.ChangeDetectorRef }]; }, propDecorators: { runInsideAngular: [{
                type: Input
            }], toolkitId: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], view: [{
                type: Input
            }], renderParams: [{
                type: Input
            }], toolkitParams: [{
                type: Input
            }], data: [{
                type: Input
            }], url: [{
                type: Input
            }], vertexEvent: [{
                type: Output
            }], useLegacyOverlayCreation: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VyZmFjZS1jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9zdXJmYWNlLWNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBRUwsU0FBUyxFQUlULFlBQVksRUFDWixLQUFLLEVBQ0wsTUFBTSxFQUVQLE1BQU0sZUFBZSxDQUFBO0FBRXRCLE9BQU8sRUFDYyxnQkFBZ0IsRUFBRSxrQkFBa0IsRUFDdkQsbUJBQW1CLEVBQ25CLGtCQUFrQixFQUNsQixnQkFBZ0IsRUFBRSxrQkFBa0IsRUFDcEMsTUFBTSxFQUFFLE9BQU8sRUFXZixNQUFNLEVBR3lCLG1CQUFtQixFQUFzQixNQUFNLEVBQUUsbUJBQW1CLEVBQ3BHLE1BQU0sNEJBQTRCLENBQUE7QUFFbkMsT0FBTyxFQUdMLDBCQUEwQixFQUMxQiwwQkFBMEIsRUFDM0IsTUFBTSxVQUFVLENBQUE7QUFFakIsT0FBTyxFQUFDLDJCQUEyQixFQUEwQixNQUFNLHFCQUFxQixDQUFBO0FBRXhGLE9BQU8sRUFBRSxvQkFBb0IsRUFBRSxNQUFNLDBCQUEwQixDQUFBO0FBQy9ELE9BQU8sRUFBRSxxQkFBcUIsRUFBRSxNQUFNLDJCQUEyQixDQUFBO0FBQ2pFLE9BQU8sRUFBQyxpQkFBaUIsRUFBQyxNQUFNLHVCQUF1QixDQUFBO0FBQ3ZELE9BQU8sRUFBQyx1QkFBdUIsRUFBQyxNQUFNLDhCQUE4QixDQUFBOzs7QUFFcEU7OztHQUdHO0FBS0gsTUFBTSxPQUFPLGdCQUFnQjtJQWlHM0I7Ozs7O09BS0c7SUFDSyx3QkFBd0IsQ0FBQyxZQUFtQixFQUFFLFlBQW9DLEVBQUUsZ0JBQWtDO1FBQzVILE1BQU0sUUFBUSxHQUFHLE9BQU8sQ0FBQyxJQUFJLENBQUMsc0JBQXNCLEVBQUUsWUFBWSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsQ0FBQyxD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QixFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQTtJQUV2RCxDQUFDOytHQTViVSxnQkFBZ0I7bUdBQWhCLGdCQUFnQiw4VkFGZixhQUFhOzs0RkFFZCxnQkFBZ0I7a0JBSjVCLFNBQVM7bUJBQUM7b0JBQ1AsUUFBUSxFQUFFLGlCQUFpQjtvQkFDM0IsUUFBUSxFQUFFLGFBQWE7aUJBQzFCO3lQQVVVLGdCQUFnQjtzQkFBeEIsS0FBSztnQkFPRyxTQUFTO3NCQUFqQixLQUFLO2dCQU1HLFNBQVM7c0JBQWpCLEtBQUs7Z0JBS0csSUFBSTtzQkFBWixLQUFLO2dCQUtHLFlBQVk7c0JBQXBCLEtBQUs7Z0JBT0csYUFBYTtzQkFBckIsS0FBSztnQkFNRyxJQUFJO3NCQUFaLEtBQUs7Z0JBTUcsR0FBRztzQkFBWCxLQUFLO2dCQU1JLFdBQVc7c0JBQXBCLE1BQU07Z0JBVUUsd0JBQXdCO3NCQUFoQyxLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgQ2hhbmdlRGV0ZWN0b3JSZWYsXG4gIENvbXBvbmVudCxcbiAgQ29tcG9uZW50RmFjdG9yeVJlc29sdmVyLFxuICBDb21wb25lbnRSZWYsXG4gIEVsZW1lbnRSZWYsXG4gIEV2ZW50RW1pdHRlcixcbiAgSW5wdXQsIE5nWm9uZSxcbiAgT3V0cHV0LFxuICBWaWV3Q29udGFpbmVyUmVmXG59IGZyb20gXCJAYW5ndWxhci9jb3JlXCJcblxuaW1wb3J0IHtcbiAgRWRnZVVwZGF0ZWRQYXJhbXMsIEVWRU5UX0VER0VfQURERUQsIEVWRU5UX0VER0VfVVBEQVRFRCxcbiAgRVZFTlRfR1JPVVBfVVBEQVRFRCxcbiAgRVZFTlRfTk9ERV9VUERBVEVELFxuICBFVkVOVF9QT1JUX0FEREVELCBFVkVOVF9QT1JUX1VQREFURUQsXG4gIGV4dGVuZCwgZ2V0c2VydCxcbiAgSnNQbHVtYlRvb2xraXQsXG4gIEpzUGx1bWJUb29sa2l0T3B0aW9ucyxcbiAgTm9kZSxcbiAgT2JqZWN0RGF0YSxcbiAgUG9ydFVwZGF0ZWRQYXJhbXMsXG4gIFZlcnRleCxcbiAgVmVydGV4VXBkYXRlZFBhcmFtcyxcbiAgQ29ubmVjdGlvbixcbiAgRnVsbE92ZXJsYXlTcGVjLFxuICBPdmVybGF5U3BlYyxcbiAgcmVuZGVyLFxuICBTdXJmYWNlLFxuICBUZW1wbGF0ZVJlbmRlcmVyLFxuICBDb21wb25lbnQgYXMgSnNQbHVtYkNvbXBvbmVudCwgT1ZFUkxBWV9UWVBFX0NVU1RPTSwgVUlWZXJ0ZXhEZWZpbml0aW9uLCBpc05vZGUsIEVWRU5UX0RBVEFfTE9BRF9FTkRcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7QnJvd3NlclVJQW5ndWxhciwganNQbHVtYlNlcnZpY2V9IGZyb20gXCIuL2pzcGx1bWJ0b29sa2l0LXNlcnZpY2VcIlxuaW1wb3J0IHtcbiAgQW5ndWxhclJlbmRlck9wdGlvbnMsXG4gIEFuZ3VsYXJWaWV3T3B0aW9ucyxcbiAgREVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSUQsXG4gIERFRkFVTFRfQU5HVUxBUl9UT09MS0lUX0lELCBWaWV3Tm9kZUFuZ3VsYXJPcHRpb25zXG59IGZyb20gXCIuL2NvbW1vblwiXG5cbmltcG9ydCB7QW5ndWxhckNvbXBvbmVudE92ZXJsYXlUeXBlLCBBbmd1bGFyT3ZlcmxheUNvbXBvbmVudH0gZnJvbSBcIi4vb3ZlcmxheS1jb21wb25lbnRcIlxuXG5pbXBvcnQgeyBEZWZhdWx0Tm9kZUNvbXBvbmVudCB9IGZyb20gJy4vZGVmYXVsdC1ub2RlLWNvbXBvbmVudCdcbmltcG9ydCB7IERlZmF1bHRHcm91cENvbXBvbmVudCB9IGZyb20gJy4vZGVmYXVsdC1ncm91cC1jb21wb25lbnQnXG5pbXBvcnQge0Jhc2VQb3J0Q29tcG9uZW50fSBmcm9tIFwiLi9iYXNlLnBvcnQuY29tcG9uZW50XCJcbmltcG9ydCB7TGVnYWN5QmFzZVBvcnRDb21wb25lbnR9IGZyb20gXCIuL2xlZ2FjeS1iYXNlLXBvcnQtY29tcG9uZW50XCJcblxuLyoqXG4gKiBQcm92aWRlcyBhIGNvbXBvbmVudCB0aGF0IG1hbmFnZXMgYSBzdXJmYWNlLlxuICogQGdyb3VwIENvbXBvbmVudHNcbiAqL1xuQENvbXBvbmVudCh7XG4gICAgc2VsZWN0b3I6ICdqc3BsdW1iLXN1cmZhY2UnLFxuICAgIHRlbXBsYXRlOiBgPGRpdj48L2Rpdj5gXG59KVxuZXhwb3J0IGNsYXNzIFN1cmZhY2VDb21wb25lbnQ8Vk8gZXh0ZW5kcyBBbmd1bGFyVmlld09wdGlvbnMgPSBBbmd1bGFyVmlld09wdGlvbnMsIFJPIGV4dGVuZHMgQW5ndWxhclJlbmRlck9wdGlvbnMgPSBBbmd1bGFyUmVuZGVyT3B0aW9ucz4ge1xuXG4gIC8qKlxuICAgKiBTZXQgdGhpcyB0byBmYWxzZSBpZiB5b3UgZG8gbm90IHdhbnQgdGhlIFN1cmZhY2UgdG8gc2V0IGl0c2VsZiB1cCBpbnNpZGUgYSBgcnVuT3V0c2lkZUFuZ3VsYXJgIGNhbGwuIFdlIGRvIG5vdCByZWNvbW1lbmRcbiAgICogdGhpcy4gV2hlbiB0aGUgU3VyZmFjZSBzZXR1cCBpcyBydW4gaW5zaWRlIEFuZ3VsYXIgYWxsIG9mIHRoZSBldmVudCBiaW5kaW5ncyBmcm9tIHRoZSBzdXJmYWNlJ3MgcGFuL3pvb20vZHJhZyBoYW5kbGVycyBhcmUgcGlwZWRcbiAgICogdGhyb3VnaCBBbmd1bGFyLCBjYXVzaW5nIGNoYW5nZSBkZXRlY3Rpb24gZXZlbnRzLCB3aGljaCBjYW4gcmVzdWx0IGluIGEgcGVyZm9ybWFuY2UgaGl0LiBXZSd2ZSBvbmx5IGFkZGVkIHRoaXMgaW4gY2FzZSB0aGVyZSBpc1xuICAgKiBhbiB1bmZvcmVzZWVuIGJhY2t3YXJkcyBjb21wYXRpYmlsaXR5IGlzc3VlIGluIHNvbWVvbmUncyBhcHAsIGJ1dCBhbGwgb2Ygb3VyIHRlc3Rpbmcgb2YgdGhpcyBjaGFuZ2Ugc3VnZ2VzdHMgdGhhdCBpcyB1bmxpa2VseS5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgcnVuSW5zaWRlQW5ndWxhciA9IGZhbHNlXG5cbiAgLyoqXG4gICAqIElEIG9mIHRoZSBUb29sa2l0IHRvIHdoaWNoIHRvIGF0dGFjaCB0aGUgc3VyZmFjZS4gSWYgeW91IGRvIG5vdCBwcm92aWRlIHRoaXMgYSBkZWZhdWx0IHZhbHVlIHdpbGwgYmUgdXNlZC4gWW91IG9ubHkgcmVhbGx5IG5lZWRcbiAgICogdG8gcHJvdmlkZSB0aGlzIGlmIHlvdXIgcGFnZSBoYXMgbW9yZSB0aGFuIG9uZSBpbnN0YW5jZSBvZiBKc1BsdW1iLlxuICAgKiBAcHVibGljXG4gICAqL1xuICBASW5wdXQoKSB0b29sa2l0SWQ/OnN0cmluZyA9IERFRkFVTFRfQU5HVUxBUl9UT09MS0lUX0lEXG4gIC8qKlxuICAgKiBJRCB0byB1c2UgZm9yIHRoZSBjcmVhdGVkIHN1cmZhY2UuIElmIHlvdSBkbyBub3QgcHJvdmlkZSB0aGlzIGEgZGVmYXVsdCB2YWx1ZSB3aWxsIGJlIHVzZWQuIFlvdSBvbmx5IG5lZWQgdG8gcHJvdmlkZSB0aGlzIGlmXG4gICAqIHlvdSBhcmUgcmVuZGVyaW5nIGEgSnNQbHVtYiBpbnN0YW5jZSB0byBtb3JlIHRoYW4gb25lIHN1cmZhY2UuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIEBJbnB1dCgpIHN1cmZhY2VJZD86c3RyaW5nID0gREVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSURcbiAgLyoqXG4gICAqIE9wdGlvbnMgZm9yIHRoZSB2aWV3IC0gbWFwcGluZ3Mgb2YgY29tcG9uZW50cyBhbmQgYmVoYXZpb3VyIHRvIG1vZGVsIG9iamVjdCB0eXBlcy5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgdmlldzpWT1xuICAvKipcbiAgICogT3B0aW9ucyBmb3IgdGhlIHVuZGVybHlpbmcgc3VyZmFjZSB3aWRnZXQuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIEBJbnB1dCgpIHJlbmRlclBhcmFtczpST1xuXG4gIC8qKlxuICAgKiBPcHRpb25hbCBwYXJhbWV0ZXJzIGZvciB0aGUgdW5kZXJseWluZyBUb29sa2l0LiBUaGVzZSB3aWxsIGJlIHVzZWQgb25seSBpZiB0aGUgVG9vbGtpdCBpbnN0YW5jZSB3aXRoIHRoZSBnaXZlbiBJRFxuICAgKiBoYXMgbm90IHlldCBiZWVuIGNyZWF0ZWQgc29tZXdoZXJlIGVsc2UgaW4gdGhlIGFwcC5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgdG9vbGtpdFBhcmFtcz86SnNQbHVtYlRvb2xraXRPcHRpb25zXG5cbiAgLyoqXG4gICAqIE9wdGlvbmFsIGRhdGEgdG8gbG9hZCBhZnRlciB0aGUgdmlldyBoYXMgYmVlbiBpbml0aWFsaXNlZC5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgZGF0YT86UmVjb3JkPHN0cmluZywgYW55PlxuXG4gIC8qKlxuICAgKiBPcHRpb25hbCB1cmwgZnJvbSB3aGljaCB0byBsb2FkIGRhdGEgYWZ0ZXIgdGhlIHZpZXcgaGFzIGJlZW4gaW5pdGlhbGlzZWQuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIEBJbnB1dCgpIHVybD86c3RyaW5nXG5cbiAgLyoqXG4gICAqIE91dHB1dCBldmVudCBlbWl0dGVyLCBmb3IgcHJveHlpbmcgZXZlbnRzIGZyb20gdmVydGV4IGNvbXBvbmVudHMuXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgQE91dHB1dCgpIHZlcnRleEV2ZW50ID0gbmV3IEV2ZW50RW1pdHRlcjx7dmVydGV4OlZlcnRleCwgZXZlbnQ6c3RyaW5nLCBwYXlsb2FkOmFueSwgY29tcG9uZW50OkNvbXBvbmVudFJlZjxhbnk+fT4oKVxuXG4gIC8qKlxuICAgKiBGcm9tIDYuOTAuMCB0aGlzIGNvbXBvbmVudCBjcmVhdGVzIGFuZ3VsYXIgb3ZlcmxheXMgdXNpbmcgYSBuZXcgdGVjaG5pcXVlLCB3aGljaCBoYXMgYmVlbiB0ZXN0ZWQgYW5kIGFwcGVhcnMgdG9cbiAgICogd29yayBleGFjdGx5IGxpa2UgdGhlIHByZXZpb3VzIG1ldGhvZCwgYnV0IGlmIHlvdSBydW4gaW50byBhbnkgaXNzdWVzIHlvdSBjYW4gc2V0IHRoaXMgdG8gdHJ1ZSB0byByZXZlcnQgdG8gdGhlXG4gICAqIHdheSBhbmd1bGFyIG92ZXJsYXlzIHdlcmUgY3JlYXRlZCBwcmlvciB0byA2LjkwLjAuIFRoZSBwcmV2aW91cyBtZXRob2QgZm9yIGNyZWF0aW5nIG92ZXJsYXkgY29tcG9uZW50cyBkb2VzIG5vdFxuICAgKiB3b3JrIGluIEFuZ3VsYXIgMTgsIHRob3VnaCwgc28gdGhpcyBmbGFnIGlzIGRlcHJlY2F0ZWQgYXMgd2Ugd2lsbCBub3Qgc3VwcG9ydCB0aGlzIGZvcmV2ZXIuXG4gICAqIEBwdWJsaWNcbiAgICogQGRlcHJlY2F0ZWRcbiAgICovXG4gIEBJbnB1dCgpIHVzZUxlZ2FjeU92ZXJsYXlDcmVhdGlvbiA9IGZhbHNlXG5cbiAgLyoqXG4gICAqIEBwdWJsaWNcbiAgICovXG4gICAgdG9vbGtpdDpCcm93c2VyVUlBbmd1bGFyXG5cbiAgLyoqXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIHN1cmZhY2U6U3VyZmFjZVxuXG4gICAgLy8gd2Uga2VlcCB0aGVzZSByZWZzIGluIG9yZGVyIHRvIGJlIGFibGUgdG8gY2xlYW51cCBsaXN0ZW5lcnMgcHJvcGVybHkuXG4gICAgbm9kZVVwZGF0ZUZuOihhOmFueSwgZT86YW55KT0+YW55O1xuICAgIGdyb3VwVXBkYXRlRm46KGE6YW55LCBlPzphbnkpPT5hbnk7XG4gICAgcG9ydEFkZGVkRm46KGE6YW55LCBlPzphbnkpPT5hbnk7XG4gICAgcG9ydFVwZGF0ZUZuOihhOmFueSwgZT86YW55KT0+YW55O1xuXG4gICAgZWRnZVVwZGF0ZUZuOihhOmFueSwgZT86YW55KT0+IGFueTtcbiAgICBlZGdlQWRkRm46KGE6YW55LCBlPzphbnkpID0+IGFueTtcblxuICAgIGRhdGFMb2FkRW5kRm46KCkgPT4gYW55XG5cbiAgLyoqXG4gICAqIG1hcCBvZiBvdmVybGF5cyBrZXllZCBieSBDb25uZWN0aW9uIGlkIChOT1QgZWRnZSBpZCkuIHRoZXNlIGFyZSBvdmVybGF5cyB0aGF0IHdlcmUgYWRkZWQgdG8gY29ubmVjdGlvbnMgYXMgdGhleSB3ZXJlIGJlaW5nXG4gICAqIGRyYWdnZWQsIGFuZCBzbyB0aGV5IGRpZG50IGhhdmUgYW4gYXNzb2NpYXRlZCBlZGdlLlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIF91bmluaXRpYWxpc2VkT3ZlcmxheXM6TWFwPHN0cmluZywgQXJyYXk8e2NvbXBvbmVudFJlZjpBbmd1bGFyT3ZlcmxheUNvbXBvbmVudCwgY3JlYXRlZENvbXBvbmVudDpDb21wb25lbnRSZWY8YW55Pn0+PiA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheTx7Y29tcG9uZW50UmVmOkFuZ3VsYXJPdmVybGF5Q29tcG9uZW50LCBjcmVhdGVkQ29tcG9uZW50OkNvbXBvbmVudFJlZjxhbnk+fT4+KClcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqIEBwYXJhbSBjb25uZWN0aW9uSWRcbiAgICogQHBhcmFtIGNvbXBvbmVudFJlZlxuICAgKiBAcGFyYW0gZWxcbiAgICovXG4gIHByaXZhdGUgX2FkZFVuaW5pdGlhbGl6ZWRPdmVybGF5KGNvbm5lY3Rpb25JZDpzdHJpbmcsIGNvbXBvbmVudFJlZjpBbmd1bGFyT3ZlcmxheUNvbXBvbmVudCwgY3JlYXRlZENvbXBvbmVudDpDb21wb25lbnRSZWY8YW55Pikge1xuICAgIGNvbnN0IG92ZXJsYXlzID0gZ2V0c2VydCh0aGlzLl91bmluaXRpYWxpc2VkT3ZlcmxheXMsIGNvbm5lY3Rpb25JZCwgKCkgPT4gW10pXG4gICAgb3ZlcmxheXMucHVzaCh7Y29tcG9uZW50UmVmLCBjcmVhdGVkQ29tcG9uZW50fSlcbiAgfVxuXG4gICAgY29uc3RydWN0b3IocHJpdmF0ZSBlbDpFbGVtZW50UmVmLCBwcml2YXRlICRqc3BsdW1iOmpzUGx1bWJTZXJ2aWNlLFxuICAgICAgICAgICAgICAgIHByaXZhdGUgY29tcG9uZW50RmFjdG9yeVJlc29sdmVyOkNvbXBvbmVudEZhY3RvcnlSZXNvbHZlcixcbiAgICAgICAgICAgICAgICBwcml2YXRlIHZpZXdDb250YWluZXJSZWY6Vmlld0NvbnRhaW5lclJlZixcbiAgICAgICAgICAgICAgICBwcml2YXRlIG5nWm9uZTpOZ1pvbmUsXG4gICAgICAgICAgICAgICAgcHJpdmF0ZSBjaGFuZ2VEZXRlY3RvclJlZjpDaGFuZ2VEZXRlY3RvclJlZikge1xuICAgIH1cblxuICAvKipcbiAgICogYWJzdHJhY3Qgb3V0IHRoZSBkaWZmZXJlbmNlIGluIGFjY2Vzc2luZyBuYXRpdmVFbGVtZW50IGJldHdlZW4gYW5ndWxhciAyIChmaXJzdCBjYXNlKSBhbmQgYW5ndWxhciA0LzUgKHNlY29uZCBjYXNlKVxuICAgKiBAcGFyYW0gY29tcG9uZW50XG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgZ2V0TmF0aXZlRWxlbWVudChjb21wb25lbnQ6YW55KSB7XG4gICAgICAgIHJldHVybiBjb21wb25lbnQubG9jYXRpb24ubmF0aXZlRWxlbWVudC5jaGlsZE5vZGVzWzBdLy8oY29tcG9uZW50Ll9uYXRpdmVFbGVtZW50IHx8IGNvbXBvbmVudC5sb2NhdGlvbi5uYXRpdmVFbGVtZW50KS5jaGlsZE5vZGVzWzBdO1xuICAgIH1cblxuICAvKipcbiAgICogb24gbm9kZS9ncm91cCB1cGRhdGUsIHN0b3JlIHRoZSBuZXcgZGF0YSBpbiB0aGUgdmlld1xuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gICAgbm9kZU9yR3JvdXBVcGRhdGVkKHBhcmFtczpWZXJ0ZXhVcGRhdGVkUGFyYW1zKSB7XG4gICAgICAgIGxldCBpbmZvID0gdGhpcy5zdXJmYWNlLmdldE9iamVjdEluZm8ocGFyYW1zLnZlcnRleCk7XG4gICAgICAgIGlmIChpbmZvLmVsICYmICg8YW55PmluZm8uZWwpLl9qc1BsdW1iTmdDb21wb25lbnQpIHtcbiAgICAgICAgICBjb25zdCBjb21wb25lbnQgPSAoPGFueT5pbmZvLmVsKS5fanNQbHVtYk5nQ29tcG9uZW50XG4gICAgICAgICAgY29tcG9uZW50Lm9iaiA9IHBhcmFtcy52ZXJ0ZXguZGF0YVxuICAgICAgICAgIGNvbXBvbmVudC5vYmpTaWduYWw/LnNldChjb21wb25lbnQub2JqKVxuICAgICAgICAgIGlmIChjb21wb25lbnQuY2hhbmdlRGV0ZWN0b3JSZWYpIHtcbiAgICAgICAgICAgIGNvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZi5kZXRlY3RDaGFuZ2VzKClcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgLyoqXG4gICAqIG9uIHBvcnQgdXBkYXRlLCBzdG9yZSB0aGUgbmV3IGRhdGEgaW4gdGhlIHZpZXdcbiAgICogQGludGVybmFsXG4gICAqL1xuICAgIHBvcnRVcGRhdGVkKHBhcmFtczpQb3J0VXBkYXRlZFBhcmFtcykge1xuICAgICAgbGV0IGluZm8gPSB0aGlzLnN1cmZhY2UuZ2V0T2JqZWN0SW5mbyhwYXJhbXMucG9ydClcbiAgICAgIGlmIChpbmZvLmVsKSB7XG4gICAgICAgIGNvbnN0IGNvbXBvbmVudCA9IChpbmZvLmVsIGFzIGFueSkuX2pzUGx1bWJOZ0NvbXBvbmVudCB8fCAoaW5mby5lbC5wYXJlbnROb2RlIGFzIGFueSkuX2pzUGx1bWJOZ0NvbXBvbmVudFxuICAgICAgICBpZiAoY29tcG9uZW50ICYmIChjb21wb25lbnQgaW5zdGFuY2VvZiBCYXNlUG9ydENvbXBvbmVudCB8fCBjb21wb25lbnQgaW5zdGFuY2VvZiBMZWdhY3lCYXNlUG9ydENvbXBvbmVudCkpIHtcbiAgICAgICAgICBjb21wb25lbnQub2JqID0gcGFyYW1zLnBvcnQuZGF0YVxuICAgICAgICAgIGlmIChjb21wb25lbnQuY2hhbmdlRGV0ZWN0b3JSZWYpIHtcbiAgICAgICAgICAgIGNvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZi5kZXRlY3RDaGFuZ2VzKClcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgLyoqXG4gICAqIG9uIGRhdGEgbG9hZCBlbmQsIHJlcGFpbnQgZXZlcnl0aGluZyBvbiBuZXh0IHRpY2suXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgZGF0YUxvYWRFbmQoKSB7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5zdXJmYWNlICYmIHRoaXMuc3VyZmFjZS5yZXBhaW50RXZlcnl0aGluZygpXG4gICAgICB9LCAwKVxuICAgIH1cblxuICAvKipcbiAgICogV2hlbiBhbiBlZGdlIHVwZGF0ZWQgZXZlbnQgaXMgcmVjZWl2ZWQsIGNoZWNrIGZvciBhbmd1bGFyIG92ZXJsYXlzLCBhbmQgaWYgdGhleSBoYXZlIGEgY2hhbmdlIGRldGVjdG9yLFxuICAgKiBpbnZva2UgaXQuIFVzZWQgd2l0aCBPblB1c2ggY2hhbmdlIGRldGVjdGlvbi5cbiAgICogQGludGVybmFsXG4gICAqIEBwYXJhbSBwYXJhbXNcbiAgICovXG4gIHByaXZhdGUgZWRnZVVwZGF0ZWQocGFyYW1zOkVkZ2VVcGRhdGVkUGFyYW1zKSB7XG4gICAgY29uc3QgY29ubmVjdGlvbiA9IHRoaXMuc3VyZmFjZS5nZXRSZW5kZXJlZENvbm5lY3Rpb24ocGFyYW1zLmVkZ2UuaWQpXG4gICAgaWYgKGNvbm5lY3Rpb24pIHtcbiAgICAgIGZvcihsZXQgaWQgaW4gY29ubmVjdGlvbi5vdmVybGF5cykge1xuICAgICAgICBjb25zdCBjYW52YXMgPSAoY29ubmVjdGlvbi5vdmVybGF5c1tpZF0gYXMgYW55KS5jYW52YXNcbiAgICAgICAgaWYgKGNhbnZhcyAmJiBjYW52YXMuX2pzUGx1bWJOZ0NvbXBvbmVudCAmJiBjYW52YXMuX2pzUGx1bWJOZ0NvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZikge1xuICAgICAgICAgIGNhbnZhcy5fanNQbHVtYk5nQ29tcG9uZW50LmNoYW5nZURldGVjdG9yUmVmLmRldGVjdENoYW5nZXMoKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIC8qKlxuICAgKiBUaGlzIG1ldGhvZCBpcyBpbnZva2VkIHdoZW4gYSBjb25uZWN0aW9uIGlzIGVzdGFibGlzaGVkIGluIHRoZSBVSSAobm90IGluIHRoZSBtb2RlbCksIG1lYW5pbmcgaXQgaGFzIGp1c3QgYmVlblxuICAgKiBkcmFnZ2VkLiBJZiB0aGVyZSB3ZXJlIGFueSBhbmd1bGFyIG92ZXJsYXlzIG9uIHRoZSBlZGdlIHRoZXkgd2lsbCBub3QgaGF2ZSBiZWVuIGluaXRpYWxpc2VkIHByb3Blcmx5LCBkdWUgdG8gdGhlcmVcbiAgICogbm90IGJlaW5nIGFuIGVkZ2UgcHJpb3IgdG8gdGhlIGZpbmFsaXNhdGlvbiBvZiB0aGUgY29ubmVjdGlvbi4gVGhpcyBtZXRob2Qgc2V0cyB0aGUgYGVkZ2VgIGFuZCBgb2JqYCB2YWx1ZXMgb25cbiAgICogdGhlIG92ZXJsYXksIGFuZCB0aGVuIGludm9rZXMgaXRzIGNoYW5nZSBkZXRlY3RvciwgaWYgc2V0LlxuICAgKiBAcGFyYW0gcFxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIHByaXZhdGUgX2VkZ2VBZGRlZChwOnthZGRlZEJ5TW91c2U6Ym9vbGVhbiwgY29ubmVjdGlvbjpDb25uZWN0aW9uPEVsZW1lbnQ+fSkge1xuICAgIGlmIChwLmNvbm5lY3Rpb24gJiYgcC5hZGRlZEJ5TW91c2UpIHtcbiAgICAgIGNvbnN0IG92ZXJsYXlzID0gdGhpcy5fdW5pbml0aWFsaXNlZE92ZXJsYXlzLmdldChwLmNvbm5lY3Rpb24uaWQpXG4gICAgICBpZiAob3ZlcmxheXMpIHtcbiAgICAgICAgb3ZlcmxheXMuZm9yRWFjaCgoYzogeyBjb21wb25lbnRSZWYsIGNyZWF0ZWRDb21wb25lbnQgfSkgPT4ge1xuXG4gICAgICAgICAgYy5jb21wb25lbnRSZWYub2JqID0gKHAuY29ubmVjdGlvbiBhcyBhbnkpLmVkZ2UuZGF0YVxuICAgICAgICAgIGMuY29tcG9uZW50UmVmLmVkZ2UgPSAocC5jb25uZWN0aW9uIGFzIGFueSkuZWRnZVxuXG4gICAgICAgICAgaWYgKGMuY3JlYXRlZENvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZikge1xuICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICAgIGMuY3JlYXRlZENvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZi5kZXRlY3RDaGFuZ2VzKClcbiAgICAgICAgICAgIH0sIDApXG4gICAgICAgICAgfVxuXG4gICAgICAgIH0pXG5cbiAgICAgICAgdGhpcy5fdW5pbml0aWFsaXNlZE92ZXJsYXlzLmRlbGV0ZShwLmNvbm5lY3Rpb24uaWQpXG5cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAgIC8qKlxuICAgICogQGludGVybmFsXG4gICAgKi9cbiAgICBuZ09uSW5pdCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLnRvb2xraXRJZCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwidG9vbGtpdElkIGF0dHJpYnV0ZSBub3Qgc3BlY2lmaWVkIG9uIGpzcGx1bWItc3VyZmFjZSBjb21wb25lbnRcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgLyoqXG4gICAqXG4gICAqIEBwYXJhbSB2aWV3XG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgICBwcml2YXRlIF9wcm9jZXNzQW5ndWxhck92ZXJsYXlzKHZpZXc6QW5ndWxhclZpZXdPcHRpb25zKTpBbmd1bGFyVmlld09wdGlvbnMge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIGNvbnN0IGVkZ2VUeXBlcyA9IHZpZXcuZWRnZXMgfHwge31cbiAgICAgIGZvcihsZXQgZWRnZVR5cGVJZCBpbiBlZGdlVHlwZXMpIHtcbiAgICAgICAgY29uc3QgZWRnZVR5cGUgPSBlZGdlVHlwZXNbZWRnZVR5cGVJZF1cbiAgICAgICAgaWYgKGVkZ2VUeXBlLm92ZXJsYXlzICE9IG51bGwpIHtcbiAgICAgICAgICBlZGdlVHlwZS5vdmVybGF5cyA9IGVkZ2VUeXBlLm92ZXJsYXlzLm1hcCgobzpPdmVybGF5U3BlYykgPT4ge1xuICAgICAgICAgICAgaWYgKHR5cGVvZiBvID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgICAgICAgIHJldHVybiBvXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBjb25zdCBmbyA9IG8gYXMgRnVsbE92ZXJsYXlTcGVjXG4gICAgICAgICAgICAgIGlmIChmby50eXBlID09PSBBbmd1bGFyQ29tcG9uZW50T3ZlcmxheVR5cGUpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXdTcGVjID0gZXh0ZW5kKGZvIGFzIGFueSwge1xuICAgICAgICAgICAgICAgICAgdHlwZTpPVkVSTEFZX1RZUEVfQ1VTVE9NXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICBuZXdTcGVjLm9wdGlvbnMgPSBuZXdTcGVjLm9wdGlvbnMgfHwge31cbiAgICAgICAgICAgICAgICBuZXdTcGVjLm9wdGlvbnMuY3JlYXRlID0gKGM6SnNQbHVtYkNvbXBvbmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG5cbiAgICAgICAgICAgICAgICAgIGxldCBjcmVhdGVkQ29tcG9uZW50OkNvbXBvbmVudFJlZjxhbnk+XG5cbiAgICAgICAgICAgICAgICAgIGlmICh0aGlzLnVzZUxlZ2FjeU92ZXJsYXlDcmVhdGlvbiA9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbXBvbmVudEZhY3RvcnkgPSBzZWxmLmNvbXBvbmVudEZhY3RvcnlSZXNvbHZlci5yZXNvbHZlQ29tcG9uZW50RmFjdG9yeShuZXdTcGVjLm9wdGlvbnMuY29tcG9uZW50KVxuICAgICAgICAgICAgICAgICAgICBjcmVhdGVkQ29tcG9uZW50ID0gc2VsZi52aWV3Q29udGFpbmVyUmVmLmNyZWF0ZUNvbXBvbmVudChjb21wb25lbnRGYWN0b3J5KVxuICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlZENvbXBvbmVudCA9IHNlbGYudmlld0NvbnRhaW5lclJlZi5jcmVhdGVDb21wb25lbnQobmV3U3BlYy5vcHRpb25zLmNvbXBvbmVudCk7XG4gICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgIC8vIGBfY29tcG9uZW50YCBpcyBmb3IgYWxsIHZlcnNpb25zIGZyb20gMiAtPiA5LiBgaW5zdGFuY2VgIGlzIHdoZW4gdXNpbmcgOCsgYW5kIHRoZSBJdnkgY29tcGlsZXIuXG4gICAgICAgICAgICAgICAgICBsZXQgYW5ndWxhck92ZXJsYXlDb21wb25lbnQgPSAoKGNyZWF0ZWRDb21wb25lbnQgYXMgYW55KS5fY29tcG9uZW50IHx8IGNyZWF0ZWRDb21wb25lbnQuaW5zdGFuY2UpIGFzIEFuZ3VsYXJPdmVybGF5Q29tcG9uZW50XG5cbiAgICAgICAgICAgICAgICAgIGxldCBuYXRpdmVFbCA9IGNyZWF0ZWRDb21wb25lbnQubG9jYXRpb24ubmF0aXZlRWxlbWVudC5jaGlsZE5vZGVzWzBdXG4gICAgICAgICAgICAgICAgICBlbC5hcHBlbmRDaGlsZChuYXRpdmVFbClcbiAgICAgICAgICAgICAgICAgIDsoZWwgYXMgYW55KS5fanNQbHVtYk5nQ29tcG9uZW50ID0gYW5ndWxhck92ZXJsYXlDb21wb25lbnRcblxuICAgICAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgICAgICAgVGhlcmUgd2FzIGFuIGlzc3VlIHdpdGggdGhlc2UgYW5ndWxhciBvdmVybGF5cyBvbiBlZGdlcyB0aGF0IGFyZSBiZWluZyBkcmFnZ2VkOiB0aGVyZSBpcyBubyBlZGdlXG4gICAgICAgICAgICAgICAgICAgIHdoZW4gdGhleSBhcmUgY3JlYXRlZCwgYW5kIHNvIGFuIGVycm9yIGlzIHRocm93biBieSB0aGUgY29kZSB0aGF0IHRyaWVzIHRvIGdldCB0aGUgZWRnZSdzIGBvYmpgLlxuICAgICAgICAgICAgICAgICAgICB0aGlzIGNvZGUgaGVyZSBmaXhlcyB0aGF0IG51bGwgcG9pbnRlciBleGNlcHRpb24sIGFuZCBhcyBsb25nIGFzIGEgZHJhZ2dpbmcgZWRnZSBpcyBkaXNjYXJkZWQgYW5kIHJlY3JlYXRlZFxuICAgICAgICAgICAgICAgICAgICB0aGlzIGNvZGUgc2hvdWxkIGJlIGZpbmUuIEl0IGRvZXMgbWVhbiB0aGF0IHRoZSBvdmVybGF5IHdvbnQgbmVjZXNzYXJpbHkgcGFpbnQgY29ycmVjdGx5IHdoaWxlIGRyYWdnaW5nLFxuICAgICAgICAgICAgICAgICAgICBidXQgbWF5YmUgd2UgZG9uJ3Qgd2FudCB0aGlzIG92ZXJsYXkgd2hpbGUgZHJhZ2dpbmcgYW55d2F5PyBNYXliZSB0aGVyZSBpcyByb29tIGZvciBzb21lIGNvbmNlcHQgb2ZcbiAgICAgICAgICAgICAgICAgICAgb3ZlcmxheXMgdGhhdCBhcmUgb25seSB2aXNpYmxlIHdoZW4gYW4gZWRnZSBoYXMgYmVlbiBmaW5hbGlzZWQ/XG5cbiAgICAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgICAgICAgY29uc3QgZWRnZUlkID0gYy5wYXJhbWV0ZXJzLmVkZ2VJZFxuICAgICAgICAgICAgICAgICAgaWYgKGVkZ2VJZCAhPSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGVkZ2UgPSBzZWxmLnRvb2xraXQuZ2V0RWRnZShlZGdlSWQpXG4gICAgICAgICAgICAgICAgICAgIGFuZ3VsYXJPdmVybGF5Q29tcG9uZW50LmVkZ2UgPSBlZGdlXG4gICAgICAgICAgICAgICAgICAgIGFuZ3VsYXJPdmVybGF5Q29tcG9uZW50Lm9iaiA9IGVkZ2UuZGF0YVxuICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgYW5ndWxhck92ZXJsYXlDb21wb25lbnQub2JqID0ge31cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fYWRkVW5pbml0aWFsaXplZE92ZXJsYXkoYy5pZCwgYW5ndWxhck92ZXJsYXlDb21wb25lbnQsIGNyZWF0ZWRDb21wb25lbnQpXG4gICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgIGFuZ3VsYXJPdmVybGF5Q29tcG9uZW50LnRvb2xraXQgPSBzZWxmLnRvb2xraXRcbiAgICAgICAgICAgICAgICAgIGFuZ3VsYXJPdmVybGF5Q29tcG9uZW50LnN1cmZhY2UgPSBzZWxmLnN1cmZhY2VcblxuICAgICAgICAgICAgICAgICAgY3JlYXRlZENvbXBvbmVudC5jaGFuZ2VEZXRlY3RvclJlZi5kZXRlY3RDaGFuZ2VzKClcblxuXG4gICAgICAgICAgICAgICAgICByZXR1cm4gZWxcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXR1cm4gbmV3U3BlY1xuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiBmb1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gdmlld1xuICAgIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBuZ0FmdGVyVmlld0luaXQoKSB7XG5cbiAgICBjb25zdCBzZXR1cCA9ICgpID0+IHtcblxuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcblxuICAgICAgY29uc3QgdGVtcGxhdGVSZW5kZXJlcjogVGVtcGxhdGVSZW5kZXJlcjxhbnk+ID0ge1xuICAgICAgICBhc3luY2hyb25vdXM6IGZhbHNlLFxuICAgICAgICByZWFjdGl2ZTogdHJ1ZSxcbiAgICAgICAgdXBkYXRlOiAoZWw6IGFueSwgZGF0YTogT2JqZWN0RGF0YSwgdjogVmVydGV4LCByZW5kZXJlcjogU3VyZmFjZSkgPT4geyB9LFxuICAgICAgICByZW5kZXI6IChkaXJlY3RpdmVJZDogc3RyaW5nLCBkYXRhOiBhbnksIHRvb2xraXQ6IEpzUGx1bWJUb29sa2l0LCBvYmplY3RUeXBlOiBzdHJpbmcsIHN1cmZhY2U6IFN1cmZhY2UsIGRlZjogVmlld05vZGVBbmd1bGFyT3B0aW9ucywgbW9kZWxPYmplY3Q6IFZlcnRleCwgbm9kZTogTm9kZSwgZXZlbnRJbmZvPzogYW55KSA9PiB7XG5cbiAgICAgICAgICBsZXQgY29tcG9uZW50O1xuICAgICAgICAgIGlmIChkZWYuY29tcG9uZW50ID09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbXBvbmVudCA9IGlzTm9kZShtb2RlbE9iamVjdCkgPyBEZWZhdWx0Tm9kZUNvbXBvbmVudCA6IERlZmF1bHRHcm91cENvbXBvbmVudFxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb21wb25lbnQgPSBkZWYuY29tcG9uZW50O1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGNvbXBvbmVudEZhY3RvcnkgPSBzZWxmLmNvbXBvbmVudEZhY3RvcnlSZXNvbHZlci5yZXNvbHZlQ29tcG9uZW50RmFjdG9yeShjb21wb25lbnQpO1xuICAgICAgICAgIGxldCBjcmVhdGVkQ29tcG9uZW50OiBDb21wb25lbnRSZWY8YW55PiA9IHNlbGYudmlld0NvbnRhaW5lclJlZi5jcmVhdGVDb21wb25lbnQoY29tcG9uZW50RmFjdG9yeSk7XG5cbiAgICAgICAgICAvLyBgX2NvbXBvbmVudGAgaXMgZm9yIGFsbCB2ZXJzaW9ucyBmcm9tIDIgLT4gOS4gYGluc3RhbmNlYCBpcyB3aGVuIHVzaW5nIDgrIGFuZCB0aGUgSXZ5IGNvbXBpbGVyLlxuICAgICAgICAgIGxldCBfY29tcG9uZW50UmVmID0gKGNyZWF0ZWRDb21wb25lbnQgYXMgYW55KS5fY29tcG9uZW50IHx8IGNyZWF0ZWRDb21wb25lbnQuaW5zdGFuY2U7XG5cbiAgICAgICAgICBfY29tcG9uZW50UmVmLm9iaiA9IGRhdGEgfHwge307XG4gICAgICAgICAgX2NvbXBvbmVudFJlZi50b29sa2l0ID0gdG9vbGtpdDtcbiAgICAgICAgICBfY29tcG9uZW50UmVmLnN1cmZhY2UgPSBzdXJmYWNlO1xuICAgICAgICAgIF9jb21wb25lbnRSZWYubW9kZWxPYmplY3QgPSBtb2RlbE9iamVjdDtcblxuICAgICAgICAgIC8vIHBvcHVsYXRlIGFueSBkZWNsYXJlZCBpbnB1dHMgZnJvbSBvYmpcbiAgICAgICAgICBjb21wb25lbnRGYWN0b3J5LmlucHV0cy5mb3JFYWNoKChwdCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcHYgPSBfY29tcG9uZW50UmVmLm9ialtwdC5wcm9wTmFtZV1cbiAgICAgICAgICAgIGlmIChwdiAhPSBudWxsKSB7XG4gICAgICAgICAgICAgIF9jb21wb25lbnRSZWZbcHQucHJvcE5hbWVdID0gcHZcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KVxuXG4gICAgICAgICAgY29tcG9uZW50RmFjdG9yeS5vdXRwdXRzLmZvckVhY2goKHB0KSA9PiB7XG4gICAgICAgICAgICBfY29tcG9uZW50UmVmW3B0LnByb3BOYW1lXS5zdWJzY3JpYmUoZGF0YSA9PiBzZWxmLnZlcnRleEV2ZW50LmVtaXQoe1xuICAgICAgICAgICAgICB2ZXJ0ZXg6IG1vZGVsT2JqZWN0LFxuICAgICAgICAgICAgICBldmVudDogcHQucHJvcE5hbWUsXG4gICAgICAgICAgICAgIHBheWxvYWQ6IGRhdGEsXG4gICAgICAgICAgICAgIGNvbXBvbmVudDogY3JlYXRlZENvbXBvbmVudFxuICAgICAgICAgICAgfSkpXG4gICAgICAgICAgfSlcblxuICAgICAgICAgIC8vIGlmIGFuZ3VsYXIgZGVmIGhhcyAnaW5wdXRzJyBzZXQsIHNldCB0aGVtIG9uIHRoZSBjb21wb25lbnQuIHRoaXMgaXMgZGlmZmVyZW50IHRvIHRoZSBtZWNoYW5pc20gYWJvdmUsIGluIHdoaWNoIHZhbHVlcyBhcmUgZXh0cmFjdGVkIGZyb21cbiAgICAgICAgICAvLyBlYWNoIG5vZGUncyBiYWNraW5nIGRhdGEuIGhlcmUgd2UgaW5qZWN0IHZhbHVlcyBlaXRoZXIgYXMgYSBzdHJpbmcgb3IgZnJvbSBzb21lIGFyYml0cmFyeSBmdW5jdGlvbi5cbiAgICAgICAgICBpZiAoZGVmLmlucHV0cyAhPSBudWxsKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBrIGluIGRlZi5pbnB1dHMpIHtcbiAgICAgICAgICAgICAgY29uc3QgdiA9IGRlZi5pbnB1dHNba11cbiAgICAgICAgICAgICAgY29uc3QgdmFsdWUgPSB0eXBlb2YgdiA9PSBcInN0cmluZ1wiID8gdiA6IHYobW9kZWxPYmplY3QpXG4gICAgICAgICAgICAgIF9jb21wb25lbnRSZWZba10gPSB2YWx1ZVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGNyZWF0ZWRDb21wb25lbnQuY2hhbmdlRGV0ZWN0b3JSZWYuZGV0ZWN0Q2hhbmdlcygpXG5cbiAgICAgICAgICAvLyBUT0RPIGlkZWFsbHkgdGhpcyBzaG91bGQgbm90IGJlIG5lY2Vzc2FyeVxuICAgICAgICAgIGNvbnN0IG5hdGl2ZUVsZW1lbnQgPSBzZWxmLmdldE5hdGl2ZUVsZW1lbnQoY3JlYXRlZENvbXBvbmVudClcbiAgICAgICAgICBfY29tcG9uZW50UmVmLl9lbCA9IG5hdGl2ZUVsZW1lbnRcbiAgICAgICAgICBfY29tcG9uZW50UmVmLl9lbC5fanNQbHVtYk5nQ29tcG9uZW50ID0gX2NvbXBvbmVudFJlZlxuICAgICAgICAgIF9jb21wb25lbnRSZWYuX2VsLl9yZWYgPSBjcmVhdGVkQ29tcG9uZW50OyAvLyB3ZSBzdG9yZSBfcmVmIHNvIHdlIGNhbiBjYWxsIGBkZXN0cm95YCBvbiBpdCBsYXRlciBpZiB0aGUgbm9kZSBpcyByZW1vdmVkLlxuXG4gICAgICAgICAgc3VyZmFjZS52ZXJ0ZXhSZW5kZXJlZChtb2RlbE9iamVjdCwgbmF0aXZlRWxlbWVudCwgZGVmLCBldmVudEluZm8pXG4gICAgICAgIH0sXG4gICAgICAgIGNsZWFudXBWZXJ0ZXg6IChvYmpJZDogc3RyaW5nLCBlbDogYW55KSA9PiB7XG4gICAgICAgICAgZWwuX3JlZiAmJiBlbC5fcmVmLmRlc3Ryb3koKVxuICAgICAgICAgIGVsLnBhcmVudE5vZGUgJiYgZWwucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChlbClcbiAgICAgICAgfSxcbiAgICAgICAgY2xlYW51cFBvcnQ6IChvYmpJZDogc3RyaW5nLCBlbDogYW55KSA9PiB7XG4gICAgICAgICAgZWwuX3JlZiAmJiBlbC5fcmVmLmRlc3Ryb3koKVxuICAgICAgICAgIGVsLnBhcmVudE5vZGUgJiYgZWwucGFyZW50Tm9kZS5yZW1vdmVDaGlsZChlbClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBsZXQgdG9vbGtpdCA9IHRoaXMuJGpzcGx1bWIuZ2V0VG9vbGtpdCh0aGlzLnRvb2xraXRJZCwgdGhpcy50b29sa2l0UGFyYW1zKVxuICAgICAgdGhpcy50b29sa2l0ID0gdG9vbGtpdFxuXG4gICAgICBjb25zdCB2aWV3ID0gdGhpcy5fcHJvY2Vzc0FuZ3VsYXJPdmVybGF5cyh0aGlzLnZpZXcgfHwge30pXG4gICAgICBjb25zdCByZW5kZXJQYXJhbXMgPSBleHRlbmQ8YW55Pih0aGlzLnJlbmRlclBhcmFtcyB8fCB7fSwge1xuICAgICAgICB2aWV3OiB2aWV3XG4gICAgICB9KTtcblxuXG4gICAgICB0aGlzLnN1cmZhY2UgPSByZW5kZXIodG9vbGtpdCwgc2VsZi5lbC5uYXRpdmVFbGVtZW50LmNoaWxkTm9kZXNbMF0sIHRlbXBsYXRlUmVuZGVyZXIsIHJlbmRlclBhcmFtcylcbiAgICAgIHRoaXMuJGpzcGx1bWIuYWRkU3VyZmFjZSh0aGlzLnN1cmZhY2VJZCwgdGhpcy5zdXJmYWNlKVxuXG4gICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgIHRoaXMubm9kZVVwZGF0ZUZuID0gdGhpcy5ub2RlT3JHcm91cFVwZGF0ZWQuYmluZCh0aGlzKVxuICAgICAgdG9vbGtpdC5iaW5kKEVWRU5UX05PREVfVVBEQVRFRCwgdGhpcy5ub2RlVXBkYXRlRm4pXG4gICAgICB0b29sa2l0LmJpbmQoRVZFTlRfUE9SVF9BRERFRCwgdGhpcy5ub2RlVXBkYXRlRm4pXG4gICAgICB0b29sa2l0LmJpbmQoRVZFTlRfR1JPVVBfVVBEQVRFRCwgdGhpcy5ub2RlVXBkYXRlRm4pXG5cbiAgICAgIHRoaXMucG9ydFVwZGF0ZUZuID0gdGhpcy5wb3J0VXBkYXRlZC5iaW5kKHRoaXMpXG4gICAgICB0b29sa2l0LmJpbmQoRVZFTlRfUE9SVF9VUERBVEVELCB0aGlzLnBvcnRVcGRhdGVGbilcblxuICAgICAgdGhpcy5lZGdlVXBkYXRlRm4gPSB0aGlzLmVkZ2VVcGRhdGVkLmJpbmQodGhpcylcbiAgICAgIHRvb2xraXQuYmluZChFVkVOVF9FREdFX1VQREFURUQsIHRoaXMuZWRnZVVwZGF0ZUZuKVxuXG4gICAgICB0aGlzLmVkZ2VBZGRGbiA9IHRoaXMuX2VkZ2VBZGRlZC5iaW5kKHRoaXMpXG4gICAgICB0aGlzLnN1cmZhY2UuYmluZChFVkVOVF9FREdFX0FEREVELCB0aGlzLmVkZ2VBZGRGbilcblxuICAgICAgdGhpcy5kYXRhTG9hZEVuZEZuID0gdGhpcy5kYXRhTG9hZEVuZC5iaW5kKHRoaXMpXG4gICAgICB0b29sa2l0LmJpbmQoRVZFTlRfREFUQV9MT0FEX0VORCwgdGhpcy5kYXRhTG9hZEVuZEZuKVxuXG4gICAgICBpZiAodGhpcy5kYXRhKSB7XG4gICAgICAgIHRoaXMudG9vbGtpdC5sb2FkKHtkYXRhOnRoaXMuZGF0YX0pXG4gICAgICB9IGVsc2UgaWYgKHRoaXMudXJsKSB7XG4gICAgICAgIHRoaXMudG9vbGtpdC5sb2FkKHt1cmw6dGhpcy51cmx9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnJ1bkluc2lkZUFuZ3VsYXIpIHtcbiAgICAgIHNldHVwKClcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5uZ1pvbmUucnVuT3V0c2lkZUFuZ3VsYXIoKCkgPT4gc2V0dXAoKSlcbiAgICB9XG5cblxuICB9XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgbmdPbkRlc3Ryb3koKSB7XG4gICAgdGhpcy4kanNwbHVtYi5yZW1vdmVTdXJmYWNlKHRoaXMuc3VyZmFjZUlkLCB0aGlzLnN1cmZhY2UpXG4gICAgdGhpcy50b29sa2l0LnVuYmluZChFVkVOVF9OT0RFX1VQREFURUQsIHRoaXMubm9kZVVwZGF0ZUZuKVxuICAgIHRoaXMudG9vbGtpdC51bmJpbmQoRVZFTlRfR1JPVVBfVVBEQVRFRCwgdGhpcy5ub2RlVXBkYXRlRm4pXG4gICAgdGhpcy50b29sa2l0LnVuYmluZChFVkVOVF9QT1JUX0FEREVELCB0aGlzLm5vZGVVcGRhdGVGbilcbiAgICB0aGlzLnRvb2xraXQudW5iaW5kKEVWRU5UX1BPUlRfVVBEQVRFRCwgdGhpcy5wb3J0VXBkYXRlRm4pXG4gICAgdGhpcy50b29sa2l0LnVuYmluZChFVkVOVF9FREdFX1VQREFURUQsIHRoaXMuZWRnZVVwZGF0ZUZuKVxuICAgIHRoaXMudG9vbGtpdC51bmJpbmQoRVZFTlRfREFUQV9MT0FEX0VORCwgdGhpcy5kYXRhTG9hZEVuZEZuKVxuICAgIHRoaXMuc3VyZmFjZS51bmJpbmQoRVZFTlRfRURHRV9BRERFRCwgdGhpcy5lZGdlQWRkRm4pXG5cbiAgfVxufVxuIl19
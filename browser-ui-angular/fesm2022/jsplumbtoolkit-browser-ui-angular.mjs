import * as i0 from '@angular/core';
import { Injectable, Component, Input, inject, ChangeDetectorRef, signal, computed, Directive, EventEmitter, Output, NgModule, ElementRef } from '@angular/core';
import * as i2 from '@angular/common';
import { CommonModule } from '@angular/common';
import { EVENT_DATA_LOAD_END, EVENT_NODE_ADDED, EVENT_GROUP_ADDED, BrowserUIBase, log, MiniviewPlugin, ShapeLibraryImpl, SvgExporter, SvgExporterUI, ImageExporter, ImageExporterUI, EVENT_PORT_UPDATED, getsert, extend, OVERLAY_TYPE_CUSTOM, isNode, render, EVENT_NODE_UPDATED, EVENT_PORT_ADDED, EVENT_GROUP_UPDATED, EVENT_EDGE_UPDATED, EVENT_EDGE_ADDED, DEFAULT, DropManager, SurfaceDropManager, ShapeLibraryDefaults, ShapeLibraryPalette, LassoPlugin, EVENT_SURFACE_MODE_CHANGED, EVENT_UNDOREDO_UPDATE, TRUE, FALSE, SURFACE_MODE_PAN, SURFACE_MODE_SELECT, PAN_VIEW_BOX, PAN_PATH, LASSO_VIEW_BOX, LASSO_PATH, ZOOM_TO_FIT_VIEW_BOX, ZOOM_TO_FIT_PATH, EdgeTypePicker, CLASS_CONTROLS, CLASS_EXPORT_CONTROLS, Inspector } from '@jsplumbtoolkit/browser-ui';

/**
 * The default value that will be used for a toolkit id.
 * @group Constants
 */
const DEFAULT_ANGULAR_TOOLKIT_ID = "toolkit";
/**
 * The default value that will be used for a surface id.
 * @group Constants
 */
const DEFAULT_ANGULAR_SURFACE_ID = "surface";
/**
 * The default ID of a shape library stored/retrieved on the surface. If your app only uses one shape library you wont need to
 * provide a shapeLibraryId to your shape palette or shape components.
 * @group Constants
 */
const DEFAULT_SHAPE_LIBRARY_ID = "shapeLibrary";

const toolkits = {};
const surfaces = {};
const miniviews = {};
const _workQueues = {};
const _surfaceEventHandlers = {};
function _addASurfaceListener(surfaceId, event, fn) {
    _surfaceEventHandlers[surfaceId] = _surfaceEventHandlers[surfaceId] || {};
    _surfaceEventHandlers[surfaceId][event] = fn;
    surfaces[surfaceId].toolkitInstance.bind(event, fn);
}
function _addSurfaceListeners(surfaceId) {
    const dle = function () {
        setTimeout(miniviews[surfaceId].invalidate, 0);
    }.bind(this);
    const na = function (params) {
        setTimeout(function () {
            miniviews[surfaceId].invalidate(params.node.id);
        }, 0);
    }.bind(this);
    const ga = function (params) {
        setTimeout(function () {
            miniviews[surfaceId].invalidate(params.group.id);
        }, 0);
    }.bind(this);
    _addASurfaceListener(surfaceId, EVENT_DATA_LOAD_END, dle);
    _addASurfaceListener(surfaceId, EVENT_NODE_ADDED, na);
    _addASurfaceListener(surfaceId, EVENT_GROUP_ADDED, ga);
}
/**
 * Angular specific renderer. This is the underlying model instance that a surface component is attached to.
 * @public
 */
class BrowserUIAngular extends BrowserUIBase {
    render(container, options) {
        log("render called directly on BrowserUIAngular class: should not happen. Surface component should use internal render.");
        return null;
    }
}
/**
 * The jsPlumbService provides the core of the Angular integration, offering methods to create and retrieve instances of the Toolkit.
 * @group Services
 */
class jsPlumbService {
    constructor() {
        /**
         * datastore for user set values.
         */
        this.data = new Map();
    }
    /**
     * Create (or get if existing) a Toolkit instance.
     * @param id ID of the instance to either create or retrieve. If you do not supply this, the default Toolkit ID will be used.
     * @param params Optional constructor options for the Toolkit instance.
     * @public
     */
    getToolkit(id, params) {
        id = id || DEFAULT_ANGULAR_TOOLKIT_ID;
        if (!toolkits[id]) {
            toolkits[id] = new BrowserUIAngular(params || {});
        }
        return toolkits[id];
    }
    /**
     * Registers a surface. This method is for internal use.
     * @param id
     * @param surface
     * @internal
     */
    addSurface(id, surface) {
        surfaces[id] = surface;
        _surfaceEventHandlers[id] = {};
        surface._ngId = id;
        if (_workQueues[id]) {
            for (let i = 0; i < _workQueues[id].length; i++) {
                try {
                    _workQueues[id][i][0](surface, _workQueues[id][i][1]);
                }
                catch (e) {
                    log("Cannot create component " + e);
                }
            }
        }
        delete _workQueues[id];
    }
    /**
     * Removes the given surface. For internal use.
     * @param id
     * @param surface
     * @internal
     */
    removeSurface(id, surface) {
        for (let event in _surfaceEventHandlers[id]) {
            surface.toolkitInstance.unbind(event, _surfaceEventHandlers[id][event]);
        }
        surface.destroy();
        delete surfaces[id];
        delete miniviews[id];
    }
    /**
     * Gets the surface with the given id, passing it to the supplied callback function. If a surface with the given ID does
     * not exist, the request is queued, and then if a surface with the given ID is subsequently registered, each callback
     * for that surface registered via this method is executed in turn.
     * @param id ID of the surface to retrieve
     * @param callback Function to call when the surface has been retrieved.
     * @param _params Optional parameters to pass back into the callback upon successful retrieval of the surface.
     * @public
     */
    getSurface(id, callback, _params) {
        const surface = surfaces[id];
        if (surface) {
            callback(surface);
        }
        else {
            _workQueues[id] = _workQueues[id] || [];
            _workQueues[id].push([callback, _params || {}]);
        }
    }
    /**
     * Adds a miniview to the surface with the given id. For internal use.
     * @param surfaceId
     * @param params
     * @internal
     */
    addMiniview(surfaceId, params) {
        this.getSurface(surfaceId, (surface) => {
            let miniview = surface.addPlugin({
                type: MiniviewPlugin.type,
                options: {
                    container: params.container,
                    elementFilter: params.elementFilter,
                    typeFunction: params.typeFunction
                }
            });
            miniviews[surfaceId] = miniview;
            _addSurfaceListeners(surfaceId);
        }, null);
    }
    /**
     * Store an arbitrary value on the service.
     * @param key
     * @param value
     * @public
     */
    store(key, value) {
        this.data.set(key, value);
    }
    /**
     * Retrieve an arbitrary value from the service.
     * @param key
     * @public
     */
    retrieve(key) {
        return this.data.get(key);
    }
    /**
     * Register a shape library. A convenience method that creates a shape library and stores it
     * @param shapeSets the Shapes sets to register
     * @param key Key to register the shape library with. If you omit this, the default id will be used. If you call this
     * method multiple times without providing a `key`, the service will just overwrite what you previously stored.
     * @param typeParameter The property to use to map an object's type. Defaults to "type".
     * @param categoryParameter The property to use to map an object's category (ie which shape set to use). Defaults to "category".
     * @public
     */
    registerShapeLibrary(shapeSets, key, typeParameter, categoryParameter) {
        this.store(key || DEFAULT_SHAPE_LIBRARY_ID, new ShapeLibraryImpl(shapeSets, {
            typeParameter, categoryParameter
        }));
    }
    /**
     * Retrieve a shape library. A convenience method that prefixes the given key and then calls `retrieve`.
     * @param key Key used to register the shape library. If omitted, the default shape library key will be used.
     * @public
     */
    retrieveShapeLibrary(key) {
        return this.retrieve(key || DEFAULT_SHAPE_LIBRARY_ID);
    }
    /**
     * Export an SVG from some Surface, using either the ShapeLibrary registered on the surface, or one registered on the jsPlumb Angular service.
     * @param options
     */
    exportSvg(options) {
        const shapeLibraryId = options.shapeLibraryId;
        const shapeLibrary = options.shapeLibrary || this.retrieveShapeLibrary(shapeLibraryId) || options.surface._$_shapeLibrary;
        if (shapeLibrary == null) {
            log("Cannot export SVG - no shape library found");
            return {
                width: 0, height: 0, svg: "", dataUrl: "", viewBoxOnlySvg: ""
            };
        }
        else {
            return new SvgExporter(options.surface, shapeLibrary).export(options);
        }
    }
    /**
     * Show the export SVG UI for some Surface, using either the ShapeLibrary registered on the surface, or one registered on the jsPlumb Angular service.
     * @param options
     */
    showSvgExportUI(options) {
        const shapeLibraryId = options.shapeLibraryId;
        const shapeLibrary = options.shapeLibrary || this.retrieveShapeLibrary(shapeLibraryId) || options.surface._$_shapeLibrary;
        if (shapeLibrary == null) {
            log("Cannot init export SVG UI - no shape library found");
            return {
                width: 0, height: 0, svg: "", dataUrl: "", viewBoxOnlySvg: ""
            };
        }
        else {
            return new SvgExporterUI(options.surface, shapeLibrary).export(options);
        }
    }
    /**
     * Export an image from some Surface, using either the ShapeLibrary registered on the surface, or one registered on the jsPlumb Angular service.
     * @param options
     */
    exportImage(options, onready) {
        const shapeLibraryId = options.shapeLibraryId;
        const shapeLibrary = options.shapeLibrary || this.retrieveShapeLibrary(shapeLibraryId) || options.surface._$_shapeLibrary;
        if (shapeLibrary == null) {
            log("Cannot export image - no shape library found");
        }
        else {
            new ImageExporter(options.surface, shapeLibrary).export(options, onready);
        }
    }
    /**
     * Show the image export UI for some Surface, using either the ShapeLibrary registered on the surface, or one registered on the jsPlumb Angular service.
     * @param options
     */
    showImageExportUI(options) {
        const shapeLibraryId = options.shapeLibraryId;
        const shapeLibrary = options.shapeLibrary || this.retrieveShapeLibrary(shapeLibraryId) || options.surface._$_shapeLibrary;
        if (shapeLibrary == null) {
            log("Cannot init export image UI - no shape library found");
        }
        else {
            new ImageExporterUI(options.surface, shapeLibrary).export(options);
        }
    }
    exportPNG(options, onready) {
        options.type = "image/png";
        this.exportImage(options, onready);
    }
    exportJPG(options, onready) {
        options.type = "image/jpeg";
        options.quality = options.quality || 1.0;
        this.exportImage(options, onready);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbService, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbService }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbService, decorators: [{
            type: Injectable
        }] });

/**
 * A component that provides a miniview.
 * @group Components
 */
class MiniviewComponent {
    constructor(el, $jsplumb, ngZone) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.ngZone = ngZone;
        /**
         * Set this to false if you do not want the Miniview to set itself up inside a `runOutsideAngular` call. We do not recommend
         * this. When the Miniview setup is run inside Angular all of the event bindings from the surface's pan/zoom/drag handlers are piped
         * through Angular, causing change detection events, which can result in a performance hit. We've only added this in case there is
         * an unforeseen backwards compatibility issue in someone's app, but all of our testing of this change suggests that is unlikely.
         */
        this.runInsideAngular = false;
        /**
         * ID of the surface to attach the miniview to. Only required if you have more than one surface in your UI.
         * @public
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        if (!this.surfaceId) {
            throw new Error("surface-id attribute not specified on jsplumb-miniview component");
        }
        const setup = () => this.$jsplumb.addMiniview(this.surfaceId, {
            container: this.el.nativeElement.childNodes[0],
            elementFilter: this.elementFilter,
            typeFunction: this.typeFunction,
            activeTracking: this.activeTracking !== false,
            clickToCenter: this.clickToCenter !== false
        });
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
    redraw() {
        this.$jsplumb.getSurface(this.surfaceId, (s) => {
            const m = s.getPlugin(MiniviewPlugin.type);
            if (m != null) {
                m.invalidate();
            }
        });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: MiniviewComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }, { token: i0.NgZone }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: MiniviewComponent, selector: "jsplumb-miniview", inputs: { runInsideAngular: "runInsideAngular", surfaceId: "surfaceId", elementFilter: "elementFilter", typeFunction: "typeFunction", activeTracking: "activeTracking", clickToCenter: "clickToCenter" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: MiniviewComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-miniview',
                    template: `<div></div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }, { type: i0.NgZone }]; }, propDecorators: { runInsideAngular: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], elementFilter: [{
                type: Input
            }], typeFunction: [{
                type: Input
            }], activeTracking: [{
                type: Input
            }], clickToCenter: [{
                type: Input
            }] } });

/**
 * Defines the type for an overlay that is represented by an angular component. Use this value in your views instead of
 * "Arrow", "Label" etc.
 * @group Components
 */
const AngularComponentOverlayType = "AngularComponent";
/**
 * A base implementation of AngularOverlayComponent. You should extend this class if you use a component for an overlay;
 * if you do not extend this class be sure to inject a ChangeDetectorRef into your overlay component's constructor.
 * an `updateEdge` and a `removeEdge` method, as helpers.
 * @group Components
 */
class BaseAngularOverlayComponent {
    constructor() {
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
    }
    updateEdge(updates) {
        this.toolkit.updateEdge(this.edge, updates);
    }
    removeEdge() {
        this.toolkit.removeEdge(this.edge);
    }
}

/**
 * The base class for components that will be rendered as Nodes and Groups. You should not extend this
 * component - you should extend {@link BaseNodeComponent} or {@link BaseGroupComponent}.
 * @group Components
 */
class BaseVertexComponent {
    constructor() {
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        /**
         * This signal represents the underlying data for the vertex this component represents.
         */
        this.objSignal = signal(undefined);
    }
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit() {
        this.objSignal.set(this.obj);
    }
    /**
     * Gets the vertex that this component represents.
     * @public
     */
    getVertex() { return this._getVertex(); }
    /**
     * @internal
     */
    ngOnDestroy() {
        delete this._el._jsPlumbNgComponent._el;
        delete this._el;
        delete this.toolkit;
        delete this.surface;
    }
    /**
     * Removes the vertex this component represents from the data model, which will cause this component to be cleaned up.
     * @public
     */
    removeVertex() {
        this.toolkit.remove(this.getVertex());
    }
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type, data) {
        this.toolkit.addNewPort(this.getVertex(), type, data);
    }
    /**
     * Shortcut method to update the current data backing this vertex, for convenience.
     * @param data
     * @public
     */
    updateVertex(data) {
        this.toolkit.updateVertex(this.getVertex(), data);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent, decorators: [{
            type: Injectable
        }], propDecorators: { obj: [{
                type: Input
            }], toolkit: [{
                type: Input
            }], surface: [{
                type: Input
            }], modelObject: [{
                type: Input
            }] } });

/**
 * The base class for components that will be rendered as Nodes . Your node components should extend this class.
 * @group Components
 */
class BaseNodeComponent extends BaseVertexComponent {
    /**
     * Gets the node that this component represents.
     */
    getNode() { return this.toolkit.getNode(this.toolkit.getNodeId(this.obj)); }
    /**
     * @internal
     */
    _getVertex() {
        return this.getNode();
    }
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     */
    updateNode(data) {
        this.updateVertex(data);
    }
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     */
    removeNode() {
        this.removeVertex();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent, deps: null, target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent, decorators: [{
            type: Injectable
        }] });

/**
 * This component will be used as the default component when rendering nodes, if you do not provide a specific `component` mapping
 * for a given node type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
class DefaultNodeComponent extends BaseNodeComponent {
    constructor() {
        super(...arguments);
        this.label = computed(() => this.objSignal().label || "");
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultNodeComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: DefaultNodeComponent, selector: "ng-component", usesInheritance: true, ngImport: i0, template: `<div class="jtk-default-node">{{label()}}</div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultNodeComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div class="jtk-default-node">{{label()}}</div>`
                }]
        }] });

/**
 * The base class for components that will be rendered as Groups. Your Group components should extend this class.
 * @group Components
 */
class BaseGroupComponent extends BaseVertexComponent {
    /**
     * Gets the node that this component represents.
     */
    getGroup() { return this.toolkit.getGroup(this.toolkit.getGroupId(this.obj)); }
    /**
     * @internal
     */
    _getVertex() {
        return this.getGroup();
    }
    /**
     * Shortcut method to update the current data backing this Group, for convenience.
     * @param data
     */
    updateGroup(data) {
        this.updateVertex(data);
    }
    /**
     * Shortcut method to remove the Group (and therefore this whole component)
     */
    removeGroup() {
        this.removeVertex();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent, deps: null, target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent, decorators: [{
            type: Injectable
        }] });

/**
 * This component will be used as the default component when rendering groups, if you do not provide a specific `component` mapping
 * for a given group type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
class DefaultGroupComponent extends BaseGroupComponent {
    constructor() {
        super(...arguments);
        this.label = computed(() => this.objSignal().label || "");
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultGroupComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: DefaultGroupComponent, selector: "ng-component", usesInheritance: true, ngImport: i0, template: `<div class="jtk-default-group">{{label()}}</div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultGroupComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div class="jtk-default-group">{{label()}}</div>`
                }]
        }] });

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
class BasePortComponent {
    /**
     * Listens for an update event on the Toolkit. When the updated vertex's ID matches this component's vertex's id, we set a new value on `objSignal`.
     * @param n
     * @internal
     */
    _signalBinding(n) {
        if (this.parent != null) {
            if (n.vertex.id === this.parent.obj['id'] && n.port.id === this.obj['id']) {
                this.objSignal.set(this.obj);
            }
        }
    }
    /**
     * BasePortComponent requires an ElementRef to be passed in.
     * @public
     * @param el
     */
    constructor(el) {
        this.el = el;
        /**
         * This signal represents the underlying data for the vertex this component represents.
         * @public
         */
        this.objSignal = signal(undefined);
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        el.nativeElement._jsPlumbNgComponent = this;
    }
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit() {
        if (this.obj == null) {
            log(`WARN: cannot instantiate port component; "obj" not set`);
            return;
        }
        if (this.parent == null) {
            log(`WARN: cannot instantiate port component; "parent" not set (you need to set parent to be a BaseNodeComponent or BaseGroupComponent on this component in your template)`);
            return;
        }
        this.objSignal.set(this.obj);
        this._signalBinder = this._signalBinding.bind(this);
        this.parent.toolkit.bind(EVENT_PORT_UPDATED, this._signalBinder);
    }
    /**
     * Returns the Port backing this component.
     * @public
     */
    getPort() {
        return this.parent.getVertex().getPort(this.parent.toolkit.getPortId(this.obj));
    }
    /**
     * Returns the ID of the port. This is the ID of the port on its node/group, not the unique id of the port
     * across the entire graph.
     * @public
     */
    getPortId() {
        return this.parent.toolkit.getPortId(this.obj);
    }
    /**
     * Updates the data for the port backing this component, redrawing the component.
     * @param data
     * @public
     */
    updatePort(data) {
        this.parent.toolkit.updatePort(this.getPort(), data);
    }
    /**
     * Removes the port backing this component from the data model and from the UI.
     * @public
     */
    removePort() {
        this.parent.toolkit.removePort(this.parent.getVertex(), this.getPortId());
    }
    /**
     * @internal
     */
    ngOnDestroy() {
        this.parent.toolkit.unbind(EVENT_PORT_UPDATED, this._signalBinder);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BasePortComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: BasePortComponent, selector: "jtk-base-port", inputs: { parent: "parent", obj: "obj" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BasePortComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: 'jtk-base-port'
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { parent: [{
                type: Input
            }], obj: [{
                type: Input
            }] } });

/**
 * The original base class for components used to render ports. You must extend this component if you use a component for rendering
 * ports and you are using a LegacyBaseNodeComponent. Your extension of this component needs to declare a constructor that takes an `ElementRef`. When you call the port
 * component you need to pass the port's backing data as `obj` and its parent node/group component as `parent`. Note that as of 6.60.0 this
 * component is deprecated and will not be available in 7.x. Use `BasePortComponent` now.
 * @group Deprecated
 * @deprecated
 */
class LegacyBasePortComponent {
    /**
     * BasePortComponent requires an ElementRef to be passed in.
     * @public
     * @param el
     */
    constructor(el) {
        this.el = el;
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        el.nativeElement._jsPlumbNgComponent = this;
    }
    /**
     * Returns the Port backing this component.
     * @public
     */
    getPort() {
        return this.parent.getNode().getPort(this.parent.toolkit.getPortId(this.obj));
    }
    /**
     * Returns the ID of the port. This is the ID of the port on its node, not the unique id of the port
     * across the entire graph.
     * @public
     */
    getPortId() {
        return this.parent.toolkit.getPortId(this.obj);
    }
    /**
     * Updates the data for the port backing this component, redrawing the component.
     * @param data
     * @public
     */
    updatePort(data) {
        this.parent.toolkit.updatePort(this.getPort(), data);
    }
    /**
     * Removes the port backing this component from the data model and from the UI.
     * @public
     */
    removePort() {
        this.parent.toolkit.removePort(this.parent.getNode(), this.getPortId());
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBasePortComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: LegacyBasePortComponent, selector: "jtk-base-port", inputs: { parent: "parent", obj: "obj" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBasePortComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: 'jtk-base-port'
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { parent: [{
                type: Input
            }], obj: [{
                type: Input
            }] } });

/**
 * Provides a component that manages a surface.
 * @group Components
 */
class SurfaceComponent {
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
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }, { token: i0.ComponentFactoryResolver }, { token: i0.ViewContainerRef }, { token: i0.NgZone }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: SurfaceComponent, selector: "jsplumb-surface", inputs: { runInsideAngular: "runInsideAngular", toolkitId: "toolkitId", surfaceId: "surfaceId", view: "view", renderParams: "renderParams", toolkitParams: "toolkitParams", data: "data", url: "url", useLegacyOverlayCreation: "useLegacyOverlayCreation" }, outputs: { vertexEvent: "vertexEvent" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-surface',
                    template: `<div></div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }, { type: i0.ComponentFactoryResolver }, { type: i0.ViewContainerRef }, { type: i0.NgZone }, { type: i0.ChangeDetectorRef }]; }, propDecorators: { runInsideAngular: [{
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

/**
 * @internal
 */
class DragDropComponent {
    constructor(el, $jsplumb) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        /**
         * ID of the surface to attach to. Optional, only required if your UI has more than one surface.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    ngAfterViewInit() {
        if (!this.surfaceId)
            throw new Error("jsplumb-drag-drop: surfaceId attribute not set.");
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            let params = {
                source: this.el.nativeElement,
                selector: this.selector,
                canvasSelector: this.canvasSelector || "",
                surface: surface,
                dataGenerator: (_el) => {
                    if (!this.dataGenerator) {
                        return { type: DEFAULT };
                    }
                    else {
                        return this.dataGenerator(_el);
                    }
                }
            };
            if (this.onEdgeDrop) {
                params.onEdgeDrop = (data, edge, el, evt, pageLocation) => {
                    let positionOnSurface = surface.fromPageLocation(pageLocation.x, pageLocation.y);
                    this.onEdgeDrop(surface, data, edge, positionOnSurface, el, evt, pageLocation);
                };
            }
            if (this.onCanvasDrop) {
                params.onCanvasDrop = (data, canvasPosition, draggedElement, e, position) => {
                    this.onCanvasDrop(surface, data, position);
                };
            }
            if (this.onDrop) {
                params.onDrop = (data, target, draggedElement, e, position) => {
                    this.onDrop(surface, data, target, position, draggedElement, e);
                };
            }
            this.dropManager = new DropManager(params);
        }, null);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DragDropComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: DragDropComponent, selector: "[jsplumb-drag-drop]", inputs: { selector: "selector", surfaceId: "surfaceId", dataGenerator: "dataGenerator", onEdgeDrop: "onEdgeDrop", onCanvasDrop: "onCanvasDrop", onDrop: "onDrop", canvasSelector: "canvasSelector" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DragDropComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: "[jsplumb-drag-drop]"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }]; }, propDecorators: { selector: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], onEdgeDrop: [{
                type: Input
            }], onCanvasDrop: [{
                type: Input
            }], onDrop: [{
                type: Input
            }], canvasSelector: [{
                type: Input
            }] } });

/**
 * This directive provides a means for you to configure the ability to drag/drop nodes and groups from some part of your UI
 * into the canvas.
 * @group Components
 */
class SurfaceDropComponent {
    constructor(el, $jsplumb) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        /**
         * ID of the surface to attach to. Only required if you have more than one surface in your UI.
         * @public
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        if (!this.surfaceId)
            throw new Error("jsplumb-surface-drop: surfaceId attribute not set.");
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            let self = this;
            let params = {
                source: self.el.nativeElement,
                selector: self.selector,
                canvasSelector: self.canvasSelector || "",
                surface: surface,
                allowDropOnEdge: this.allowDropOnEdge !== "false",
                allowDropOnCanvas: this.allowDropOnCanvas !== "false",
                allowDropOnGroup: this.allowDropOnGroup !== "false",
                allowDropOnNode: this.allowDropOnNode === "true"
            };
            if (this.dataGenerator != null) {
                params.dataGenerator = this.dataGenerator;
            }
            if (this.typeGenerator != null) {
                params.typeGenerator = this.typeGenerator;
            }
            if (this.groupIdentifier != null) {
                params.groupIdentifier = this.groupIdentifier;
            }
            if (this.onVertexAdded != null) {
                params.onVertexAdded = this.onVertexAdded;
            }
            if (this.dragSize != null) {
                params.dragSize = this.dragSize;
            }
            if (this.canvasDropFilter != null) {
                params.canvasDropFilter = this.canvasDropFilter;
            }
            this.dropManager = new SurfaceDropManager(params);
        }, null);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceDropComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: SurfaceDropComponent, selector: "[jsplumb-surface-drop]", inputs: { selector: "selector", surfaceId: "surfaceId", dataGenerator: "dataGenerator", typeGenerator: "typeGenerator", groupIdentifier: "groupIdentifier", canvasSelector: "canvasSelector", allowDropOnEdge: "allowDropOnEdge", allowDropOnGroup: "allowDropOnGroup", allowDropOnCanvas: "allowDropOnCanvas", allowDropOnNode: "allowDropOnNode", onVertexAdded: "onVertexAdded", dragSize: "dragSize", canvasDropFilter: "canvasDropFilter" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceDropComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: "[jsplumb-surface-drop]"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }]; }, propDecorators: { selector: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], typeGenerator: [{
                type: Input
            }], groupIdentifier: [{
                type: Input
            }], canvasSelector: [{
                type: Input
            }], allowDropOnEdge: [{
                type: Input
            }], allowDropOnGroup: [{
                type: Input
            }], allowDropOnCanvas: [{
                type: Input
            }], allowDropOnNode: [{
                type: Input
            }], onVertexAdded: [{
                type: Input
            }], dragSize: [{
                type: Input
            }], canvasDropFilter: [{
                type: Input
            }] } });

/**
 * Provides a palette that renders a shape library, from which new vertices can be dragged onto a surface.
 * @group Components
 */
class ShapeLibraryPaletteComponent {
    constructor($jsplumb, el) {
        this.$jsplumb = $jsplumb;
        this.el = el;
        /**
         * The ID of the shape library to render. If not specified, a default will be used, which suffices for applications that
         * are only using one shape library.
         */
        this.shapeLibraryId = DEFAULT_SHAPE_LIBRARY_ID;
        /**
         * The ID of the surface to attach to. Only required if you have more than one surface in your ui.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * Optional size to use for dragged elements.
         */
        this.dragSize = { w: 150, h: 100 };
        /**
         * Optional size to use for icons.
         */
        this.iconSize = { w: 150, h: 100 };
        /**
         * Optional fill color to use for dragged elements. This should be in RGB format, _not_ a color like 'white' or 'cyan' etc.
         */
        this.fill = ShapeLibraryDefaults.FILL;
        /**
         * Optional color to use for outline of dragged elements. Should be in RGB format.
         */
        this.outline = ShapeLibraryDefaults.STROKE;
        /**
         * Message to use for the 'show all' option in the shape set drop down when there is more than one set of shapes.
         * Defaults to `Show all`.
         */
        this.showAllMessage = "Show all";
        /**
         * When true (which is the default), a newly dropped vertex will be set as the underlying Toolkit's selection.
         */
        this.selectAfterDrop = true;
        /**
         * Stroke width to use in shapes on the canvas. Defaults to 2.
         */
        this.canvasStrokeWidth = 2;
        /**
         * Stroke width to use in shapes in the palette. Defaults to 1.
         */
        this.paletteStrokeWidth = 1;
        /**
         * Optional function you can use to set some initial data for an element being dragged. Note that you cannot
         * override the object's `type` with this function.
         */
        this.dataGenerator = undefined;
    }
    ngAfterViewInit() {
        this.shapeLibrary = this.$jsplumb.retrieveShapeLibrary(this.shapeLibraryId);
        if (this.shapeLibrary == null) {
            log(`Cannot retrieve shape library with id ${this.shapeLibraryId}. Palette cannot render`);
        }
        else {
            this.$jsplumb.getSurface(this.surfaceId, (surface) => {
                new ShapeLibraryPalette({
                    container: this.el.nativeElement,
                    surface,
                    initialSet: this.initialSet,
                    dragSize: this.dragSize,
                    iconSize: this.iconSize,
                    fill: this.fill,
                    outline: this.outline,
                    showAllMessage: this.showAllMessage,
                    shapeLibrary: this.shapeLibrary,
                    selectAfterDrop: this.selectAfterDrop,
                    canvasStrokeWidth: this.canvasStrokeWidth,
                    paletteStrokeWidth: this.paletteStrokeWidth,
                    dataGenerator: this.dataGenerator,
                    onVertexAdded: this.onVertexAdded
                });
            });
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryPaletteComponent, deps: [{ token: jsPlumbService }, { token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ShapeLibraryPaletteComponent, selector: "jtk-shape-palette", inputs: { shapeLibraryId: "shapeLibraryId", surfaceId: "surfaceId", initialSet: "initialSet", dragSize: "dragSize", iconSize: "iconSize", fill: "fill", outline: "outline", showAllMessage: "showAllMessage", selectAfterDrop: "selectAfterDrop", canvasStrokeWidth: "canvasStrokeWidth", paletteStrokeWidth: "paletteStrokeWidth", dataGenerator: "dataGenerator", onVertexAdded: "onVertexAdded" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryPaletteComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div></div>`,
                    selector: `jtk-shape-palette`
                }]
        }], ctorParameters: function () { return [{ type: jsPlumbService }, { type: i0.ElementRef }]; }, propDecorators: { shapeLibraryId: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], initialSet: [{
                type: Input
            }], dragSize: [{
                type: Input
            }], iconSize: [{
                type: Input
            }], fill: [{
                type: Input
            }], outline: [{
                type: Input
            }], showAllMessage: [{
                type: Input
            }], selectAfterDrop: [{
                type: Input
            }], canvasStrokeWidth: [{
                type: Input
            }], paletteStrokeWidth: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], onVertexAdded: [{
                type: Input
            }] } });

/**
 * Provides a means to render an SVG shape into a component.
 * @group Components
 */
class ShapeLibraryComponent {
    constructor($jsplumb, ref) {
        this.$jsplumb = $jsplumb;
        this.ref = ref;
        /**
         * The ID of the shape library to use. If not specified, a default will be used, which suffices for applications that
         * are only using one shape library.
         */
        this.shapeLibraryId = DEFAULT_SHAPE_LIBRARY_ID;
    }
    _render() {
        const svg = this.ref.nativeElement.childNodes[0];
        const el = this.shapeLibrary.renderCompiledShape(this.obj, this.obj.outlineWidth || 2);
        svg.replaceChildren(el);
        if (this.showLabels) {
            const lbl = this.shapeLibrary.renderShapeLabel(this.obj, this.labelProperty, this.labelStrokeWidth, this.label);
            svg.appendChild(lbl);
        }
    }
    ngAfterViewInit() {
        this.shapeLibrary = this.$jsplumb.retrieveShapeLibrary(this.shapeLibraryId);
        if (this.shapeLibrary == null) {
            log(`Cannot retrieve shape library with id ${this.shapeLibraryId}. SVG shape drawing will not work.`);
        }
        else {
            this._render();
        }
    }
    ngOnChanges(changes) {
        if (this.shapeLibrary != null) {
            this._render();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryComponent, deps: [{ token: jsPlumbService }, { token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ShapeLibraryComponent, selector: "jtk-shape", inputs: { shapeLibraryId: "shapeLibraryId", obj: "obj", width: "width", height: "height", showLabels: "showLabels", labelProperty: "labelProperty", labelStrokeWidth: "labelStrokeWidth", label: "label" }, usesOnChanges: true, ngImport: i0, template: `<svg:svg [attr.stroke-width]="obj.outlineWidth || 2" attr.fill="{{obj.fill}}" attr.stroke="{{obj.outline}}" style="width:100%;height:100%;inset:0;position:absolute;" preserveAspectRatio="none" attr.viewBox="0 0 {{width}} {{height}}"></svg:svg>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<svg:svg [attr.stroke-width]="obj.outlineWidth || 2" attr.fill="{{obj.fill}}" attr.stroke="{{obj.outline}}" style="width:100%;height:100%;inset:0;position:absolute;" preserveAspectRatio="none" attr.viewBox="0 0 {{width}} {{height}}"></svg:svg>`,
                    selector: `jtk-shape`
                }]
        }], ctorParameters: function () { return [{ type: jsPlumbService }, { type: i0.ElementRef }]; }, propDecorators: { shapeLibraryId: [{
                type: Input
            }], obj: [{
                type: Input
            }], width: [{
                type: Input
            }], height: [{
                type: Input
            }], showLabels: [{
                type: Input
            }], labelProperty: [{
                type: Input
            }], labelStrokeWidth: [{
                type: Input
            }], label: [{
                type: Input
            }] } });

const ATTRIBUTE_CAN_UNDO = "can-undo";
const ATTRIBUTE_CAN_REDO = "can-redo";
const CLASS_SELECTED_MODE = "jtk-selected-mode";
/**
 * This component was written for the JsPlumb demonstration applications. We've included it in JsPlumb's
 * angular integration as it may provide a useful base on which to build your own. Out of the box this is "production ready",
 * but it does assume that either you're including the `jsplumbtoolkit-controls.css` stylesheet in your cascade,
 * or you've pulled out the relevant styles from that stylesheet. Also note that the default prompt for users when they
 * press the 'clear' button is in English, as are the button tooltips.
 * @group Components
 */
class ControlsComponent {
    constructor(el, $jsplumb, cdr) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.cdr = cdr;
        this.undoRedo = true;
        this.zoomToExtents = true;
        this.clear = true;
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        this.clearMessage = "Clear dataset?";
        this.buttons = [];
        this.orientation = 'row';
        this.showPanButton = true;
        this.showLassoButton = true;
    }
    ngOnInit() {
        this.modeButtons = this.buttons.filter(b => b.mode != null);
        this.otherButtons = this.buttons.filter(b => b.mode == null);
        this.$jsplumb.getSurface(this.surfaceId, (s) => {
            this.surface = s;
            this.showLassoButton = s.getPlugin(LassoPlugin.type) != null;
            this.showPanButton = this.showLassoButton === true;
            this.surface.bind(EVENT_SURFACE_MODE_CHANGED, (mode) => {
                const controls = this.getNativeElement(this.el);
                this.surface.removeClass(controls.querySelectorAll('[data-mode]'), CLASS_SELECTED_MODE);
                this.surface.addClass(controls.querySelectorAll(`[data-mode='${mode}']`), CLASS_SELECTED_MODE);
            });
            this.surface.toolkitInstance.bind(EVENT_UNDOREDO_UPDATE, (state) => {
                const controls = this.getNativeElement(this.el);
                controls.setAttribute(ATTRIBUTE_CAN_UNDO, state.undoCount > 0 ? TRUE : FALSE);
                controls.setAttribute(ATTRIBUTE_CAN_REDO, state.redoCount > 0 ? TRUE : FALSE);
            });
            this.cdr.detectChanges();
        });
    }
    getNativeElement(component) {
        return (component.nativeElement || component._nativeElement || component.location.nativeElement).childNodes[0];
    }
    panMode() {
        this.surface.setMode(SURFACE_MODE_PAN);
    }
    selectMode() {
        this.surface.setMode(SURFACE_MODE_SELECT);
    }
    zoomToFit() {
        this.surface.toolkitInstance.clearSelection();
        this.surface.zoomToFit();
    }
    undo() {
        this.surface.toolkitInstance.undo();
    }
    redo() {
        this.surface.toolkitInstance.redo();
    }
    doClear() {
        const t = this.surface.toolkitInstance;
        if ((t.getNodeCount() === 0 && t.getGroupCount() === 0) || confirm(this.clearMessage)) {
            t.clear();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ControlsComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ControlsComponent, selector: "jsplumb-controls", inputs: { undoRedo: "undoRedo", zoomToExtents: "zoomToExtents", clear: "clear", surfaceId: "surfaceId", clearMessage: "clearMessage", buttons: "buttons", orientation: "orientation" }, ngImport: i0, template: "<div class=\"jtk-controls\" [attr.data-jtk-orientation]=\"orientation\">\n              <i *ngIf=\"showPanButton\" class=\"jtk-pan-mode jtk-selected-mode\" data-mode=\"pan\" title=\"Pan Mode\" (click)=\"panMode()\">\n                <svg viewBox=\"0 0 24 24\" stroke=\"currentColor\" fill=\"none\"><path d=\"M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5 M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5 M14 5.5a1.5 1.5 0 0 1 3 0v6.5 M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\"></path></svg>\n              </i>\n              <i *ngIf=\"showLassoButton\" class=\"jtk-select-mode\" data-mode=\"select\" title=\"Select Mode\" (click)=\"selectMode()\">\n                <svg fill=\"currentColor\" viewBox=\"0 0 24 24\" stroke=\"currentColor\"><path d=\"M18.2848192,17.5777124 L20.8535534,20.1464466 C21.0488155,20.3417088 21.0488155,20.6582912 20.8535534,20.8535534 C20.6582912,21.0488155 20.3417088,21.0488155 20.1464466,20.8535534 L17.5777124,18.2848192 L15.9160251,20.7773501 C15.6899572,21.116452 15.1749357,21.0571624 15.0318354,20.6755617 L12.0318354,12.6755617 C11.8811067,12.2736185 12.2736185,11.8811067 12.6755617,12.0318354 L20.6755617,15.0318354 C21.0571624,15.1749357 21.116452,15.6899572 20.7773501,15.9160251 L18.2848192,17.5777124 L18.2848192,17.5777124 Z M17.2312404,17.0782479 L19.4104716,15.6254271 L13.3544004,13.3544004 L15.6254271,19.4104716 L17.0782479,17.2312404 C17.0974475,17.2011742 17.1201804,17.1727128 17.1464466,17.1464466 C17.1727128,17.1201804 17.2011742,17.0974475 17.2312404,17.0782479 L17.2312404,17.0782479 Z M5.5,3 C5.77614237,3 6,3.22385763 6,3.5 C6,3.77614237 5.77614237,4 5.5,4 C4.67157288,4 4,4.67157288 4,5.5 C4,5.77614237 3.77614237,6 3.5,6 C3.22385763,6 3,5.77614237 3,5.5 C3,4.11928813 4.11928813,3 5.5,3 Z M8.5,4 C8.22385763,4 8,3.77614237 8,3.5 C8,3.22385763 8.22385763,3 8.5,3 L10.5,3 C10.7761424,3 11,3.22385763 11,3.5 C11,3.77614237 10.7761424,4 10.5,4 L8.5,4 Z M13.5,4 C13.2238576,4 13,3.77614237 13,3.5 C13,3.22385763 13.2238576,3 13.5,3 L15.5,3 C15.7761424,3 16,3.22385763 16,3.5 C16,3.77614237 15.7761424,4 15.5,4 L13.5,4 Z M8.5,21 C8.22385763,21 8,20.7761424 8,20.5 C8,20.2238576 8.22385763,20 8.5,20 L10.5,20 C10.7761424,20 11,20.2238576 11,20.5 C11,20.7761424 10.7761424,21 10.5,21 L8.5,21 Z M3,8.5 C3,8.22385763 3.22385763,8 3.5,8 C3.77614237,8 4,8.22385763 4,8.5 L4,10.5 C4,10.7761424 3.77614237,11 3.5,11 C3.22385763,11 3,10.7761424 3,10.5 L3,8.5 Z M3,13.5 C3,13.2238576 3.22385763,13 3.5,13 C3.77614237,13 4,13.2238576 4,13.5 L4,15.5 C4,15.7761424 3.77614237,16 3.5,16 C3.22385763,16 3,15.7761424 3,15.5 L3,13.5 Z M3,18.5 C3,18.2238576 3.22385763,18 3.5,18 C3.77614237,18 4,18.2238576 4,18.5 C4,19.3284271 4.67157288,20 5.5,20 C5.77614237,20 6,20.2238576 6,20.5 C6,20.7761424 5.77614237,21 5.5,21 C4.11928813,21 3,19.8807119 3,18.5 Z M21,10.5 C21,10.7761424 20.7761424,11 20.5,11 C20.2238576,11 20,10.7761424 20,10.5 L20,8.5 C20,8.22385763 20.2238576,8 20.5,8 C20.7761424,8 21,8.22385763 21,8.5 L21,10.5 Z M21,5.5 C21,5.77614237 20.7761424,6 20.5,6 C20.2238576,6 20,5.77614237 20,5.5 C20,4.67157288 19.3284271,4 18.5,4 C18.2238576,4 18,3.77614237 18,3.5 C18,3.22385763 18.2238576,3 18.5,3 C19.8807119,3 21,4.11928813 21,5.5 Z\"></path></svg>\n            </i>  \n              <i *ngFor=\"let button of modeButtons\" data-mode=\"{{button.mode}}\" class=\"{{button.class}}\" title=\"{{button.title}}\"></i>\n              \n              <i *ngIf=\"zoomToExtents\" class=\"jtk-zoom-to-fit\" data-reset=\"true\" title=\"Zoom To Fit\" (click)=\"zoomToFit()\">\n                    <svg viewBox=\"0 0 32 30\" stroke=\"currentColor\" fill=\"currentColor\"><path d=\"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z\"></path></svg>              \n                </i>\n              <i *ngIf=\"undoRedo\" class=\"jtk-undo\" data-undo=\"true\" title=\"Undo last action\" (click)=\"undo()\"></i>\n              <i *ngIf=\"undoRedo\" class=\"jtk-redo\" data-redo=\"true\" title=\"Redo last action\" (click)=\"redo()\"></i>\n              <i *ngIf=\"clear\" class=\"jtk-clear-dataset\" [title]=\"clearMessage\" (click)=\"doClear()\"></i>              \n              <i *ngFor=\"let button of otherButtons\" class=\"{{button.class}}\" title=\"{{button.title}}\"></i>\n          </div>", isInline: true, dependencies: [{ kind: "directive", type: i2.NgForOf, selector: "[ngFor][ngForOf]", inputs: ["ngForOf", "ngForTrackBy", "ngForTemplate"] }, { kind: "directive", type: i2.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ControlsComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-controls',
                    template: `<div class="jtk-controls" [attr.data-jtk-orientation]="orientation">
              <i *ngIf="showPanButton" class="jtk-pan-mode ${CLASS_SELECTED_MODE}" data-mode="${SURFACE_MODE_PAN}" title="Pan Mode" (click)="panMode()">
                <svg viewBox="${PAN_VIEW_BOX}" stroke="currentColor" fill="none"><path d="${PAN_PATH}"></path></svg>
              </i>
              <i *ngIf="showLassoButton" class="jtk-select-mode" data-mode="${SURFACE_MODE_SELECT}" title="Select Mode" (click)="selectMode()">
                <svg fill="currentColor" viewBox="${LASSO_VIEW_BOX}" stroke="currentColor"><path d="${LASSO_PATH}"></path></svg>
            </i>  
              <i *ngFor="let button of modeButtons" data-mode="{{button.mode}}" class="{{button.class}}" title="{{button.title}}"></i>
              
              <i *ngIf="zoomToExtents" class="jtk-zoom-to-fit" data-reset="true" title="Zoom To Fit" (click)="zoomToFit()">
                    <svg viewBox="${ZOOM_TO_FIT_VIEW_BOX}" stroke="currentColor" fill="currentColor"><path d="${ZOOM_TO_FIT_PATH}"></path></svg>              
                </i>
              <i *ngIf="undoRedo" class="jtk-undo" data-undo="true" title="Undo last action" (click)="undo()"></i>
              <i *ngIf="undoRedo" class="jtk-redo" data-redo="true" title="Redo last action" (click)="redo()"></i>
              <i *ngIf="clear" class="jtk-clear-dataset" [title]="clearMessage" (click)="doClear()"></i>              
              <i *ngFor="let button of otherButtons" class="{{button.class}}" title="{{button.title}}"></i>
          </div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }, { type: i0.ChangeDetectorRef }]; }, propDecorators: { undoRedo: [{
                type: Input
            }], zoomToExtents: [{
                type: Input
            }], clear: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], clearMessage: [{
                type: Input
            }], buttons: [{
                type: Input
            }], orientation: [{
                type: Input
            }] } });

/**
 * A helper component that wraps an `EdgeTypePicker` from the `browser-ui` package.
 * @group Components
 */
class EdgeTypePickerComponent {
    constructor(el) {
        this.el = el;
        /**
         * Fires an event when the user selects a new style via mouse click.
         */
        this.changeEvent = new EventEmitter();
    }
    ngAfterViewInit() {
        this.inspector.onChange(() => {
            this.edgeTypePicker.select(this.inspector.getValue(this.propertyName));
        });
        const current = this.inspector.getValue(this.propertyName) || '';
        this.edgeTypePicker = new EdgeTypePicker(this.inspector.toolkit, this.el.nativeElement, this.edgeMappings, current, (v) => {
            this.inspector.setValue(this.propertyName, v);
            this.changeEvent.emit(v);
        });
        this.edgeTypePicker.render(this.propertyName);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: EdgeTypePickerComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: EdgeTypePickerComponent, selector: "jtk-edge-type", inputs: { inspector: "inspector", propertyName: "propertyName", edgeMappings: "edgeMappings" }, outputs: { changeEvent: "changeEvent" }, ngImport: i0, template: "<div></div>", isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: EdgeTypePickerComponent, decorators: [{
            type: Component,
            args: [{
                    selector: "jtk-edge-type",
                    template: "<div></div>"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { inspector: [{
                type: Input
            }], propertyName: [{
                type: Input
            }], edgeMappings: [{
                type: Input
            }], changeEvent: [{
                type: Output
            }] } });

/**
 * A component that provides buttons for exporting a canvas rendered with a shape library to SVG, PNG or JPG.
 * @group Components
 */
class ExportControlsComponent {
    constructor(el, $jsplumb, cdr) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.cdr = cdr;
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * Whether or not to show a label in front of the buttons. Defaults to true.
         */
        this.showLabel = true;
        /**
         * What to show in the label, if visible. Defaults to "Export:".
         */
        this.label = "Export:";
        /**
         * Defaults to true.
         */
        this.allowSvgExport = true;
        /**
         * Defaults to true.
         */
        this.allowPngExport = true;
        /**
         * Defaults to true.
         */
        this.allowJpgExport = true;
    }
    ngOnInit() {
        this.$jsplumb.getSurface(this.surfaceId, (s) => {
            this.surface = s;
        });
    }
    exportSVG() {
        this.$jsplumb.showSvgExportUI(Object.assign(this.svgOptions || {}, {
            surface: this.surface
        }));
    }
    exportPNG() {
        this.$jsplumb.showImageExportUI(Object.assign(this.imageOptions || {}, {
            surface: this.surface
        }));
    }
    exportJPG() {
        this.$jsplumb.showImageExportUI(Object.assign(this.imageOptions || {}, {
            surface: this.surface,
            type: "image/jpeg"
        }));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ExportControlsComponent, deps: [{ token: i0.ElementRef }, { token: jsPlumbService }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ExportControlsComponent, selector: "jsplumb-export-controls", inputs: { surfaceId: "surfaceId", showLabel: "showLabel", label: "label", margins: "margins", svgOptions: "svgOptions", imageOptions: "imageOptions", allowSvgExport: "allowSvgExport", allowPngExport: "allowPngExport", allowJpgExport: "allowJpgExport" }, ngImport: i0, template: "<div class=\"jtk-controls jtk-export-controls\">\n        <span *ngIf=\"showLabel\">{{label}}</span>\n        <i *ngIf=\"allowSvgExport\"><a href=\"#\" id=\"exportSvg\" (click)=\"exportSVG()\">SVG</a></i>\n        <i *ngIf=\"allowPngExport\"><a href=\"#\" id=\"exportPng\" (click)=\"exportPNG()\">PNG</a></i>\n        <i *ngIf=\"allowJpgExport\"><a href=\"#\" id=\"exportJpg\" (click) =\"exportJPG()\">JPG</a></i>\n    </div>", isInline: true, dependencies: [{ kind: "directive", type: i2.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ExportControlsComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-export-controls',
                    template: `<div class="${CLASS_CONTROLS} ${CLASS_EXPORT_CONTROLS}">
        <span *ngIf="showLabel">{{label}}</span>
        <i *ngIf="allowSvgExport"><a href="#" id="exportSvg" (click)="exportSVG()">SVG</a></i>
        <i *ngIf="allowPngExport"><a href="#" id="exportPng" (click)="exportPNG()">PNG</a></i>
        <i *ngIf="allowJpgExport"><a href="#" id="exportJpg" (click) ="exportJPG()">JPG</a></i>
    </div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: jsPlumbService }, { type: i0.ChangeDetectorRef }]; }, propDecorators: { surfaceId: [{
                type: Input
            }], showLabel: [{
                type: Input
            }], label: [{
                type: Input
            }], margins: [{
                type: Input
            }], svgOptions: [{
                type: Input
            }], imageOptions: [{
                type: Input
            }], allowSvgExport: [{
                type: Input
            }], allowPngExport: [{
                type: Input
            }], allowJpgExport: [{
                type: Input
            }] } });

/**
 * Angular module.  You should import this module to your app.
 * @group Modules
 */
class jsPlumbToolkitModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, declarations: [BasePortComponent,
            LegacyBasePortComponent,
            MiniviewComponent,
            SurfaceComponent,
            DragDropComponent,
            SurfaceDropComponent,
            ShapeLibraryPaletteComponent,
            ShapeLibraryComponent,
            ControlsComponent,
            ExportControlsComponent,
            EdgeTypePickerComponent,
            DefaultNodeComponent,
            DefaultGroupComponent], imports: [CommonModule], exports: [MiniviewComponent,
            SurfaceComponent,
            DragDropComponent,
            SurfaceDropComponent,
            ShapeLibraryComponent,
            ShapeLibraryPaletteComponent,
            ControlsComponent,
            ExportControlsComponent,
            EdgeTypePickerComponent] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, providers: [jsPlumbService], imports: [CommonModule] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [
                        CommonModule
                    ],
                    providers: [jsPlumbService],
                    declarations: [
                        BasePortComponent,
                        LegacyBasePortComponent,
                        MiniviewComponent,
                        SurfaceComponent,
                        DragDropComponent,
                        SurfaceDropComponent,
                        ShapeLibraryPaletteComponent,
                        ShapeLibraryComponent,
                        ControlsComponent,
                        ExportControlsComponent,
                        EdgeTypePickerComponent,
                        DefaultNodeComponent,
                        DefaultGroupComponent
                    ],
                    exports: [
                        MiniviewComponent,
                        SurfaceComponent,
                        DragDropComponent,
                        SurfaceDropComponent,
                        ShapeLibraryComponent,
                        ShapeLibraryPaletteComponent,
                        ControlsComponent,
                        ExportControlsComponent,
                        EdgeTypePickerComponent
                    ]
                }]
        }] });

/**
 * The original base class for components that will be rendered as Nodes (or Groups). As of 6.60.0 this class is deprecated
 * and will not be available in 7.x.
 * @group Deprecated
 * @deprecated
 */
class LegacyBaseNodeComponent {
    constructor() {
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
    }
    /**
     * Gets the node that this component represents.
     * @public
     */
    getNode() { return this.toolkit.getNode(this.toolkit.getNodeId(this.obj)); }
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type, data) {
        this.toolkit.addNewPort(this.getNode(), type, data);
    }
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     * @public
     */
    updateNode(data) {
        this.toolkit.updateNode(this.getNode(), data);
    }
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     * @public
     */
    removeNode() {
        this.toolkit.removeNode(this.getNode());
    }
    /**
     * @internal
     */
    ngOnDestroy() {
        delete this._el._jsPlumbNgComponent._el;
        delete this._el;
        delete this.toolkit;
        delete this.surface;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent, decorators: [{
            type: Injectable
        }], propDecorators: { obj: [{
                type: Input
            }] } });

/**
 * Base inspector component. You can extend this class and just use the `currentObj` and/or `currentType` members in your template for a simple
 * setup, or your subclass can manage its own more complicated state. This class will invoke `reset()` when there is
 * no selected object, and `refresh` when an object is selected.
 * @group Components
 */
class InspectorComponent {
    constructor() {
        /**
         * By default, this is the `type` of the current object. You can override `refresh` to implement more
         * sophisticated scenarios.
         */
        this.currentType = '';
        /**
         * The `objectType` of the current object - `Group`, `Node`, `Edge` or `Port`
         */
        this.currentObjectType = '';
        /**
         * ID of the Surface to attach to. Uses the default surface ID if you do not provide one.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * @internal
         */
        this.changeDetector = inject(ChangeDetectorRef);
        /**
         * @internal
         */
        this.$jsplumb = inject(jsPlumbService);
        /**
         * The DOM element representing this component.
         * @internal
         */
        this.el = inject(ElementRef);
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            this.surface = surface;
            this.inspector = new Inspector({
                container: this.el.nativeElement,
                showCloseButton: this.showCloseButton,
                surface,
                renderEmptyContainer: () => {
                    this.reset();
                    this.changeDetector.detectChanges();
                },
                refresh: (obj, cb) => {
                    this.currentObj = obj;
                    this.refresh(obj);
                    setTimeout(cb, 0);
                    this.changeDetector.detectChanges();
                },
                afterUpdate: () => this.afterUpdate(surface)
            });
        });
    }
    /**
     * The base implementation of this method sets the current object type from `objectType`, and it also sets the current
     * type to be the `type` of obj. You can override this
     * method to implement more sophisticated scenarios.
     * @param obj
     */
    refresh(obj) {
        this.currentType = obj.data.type;
        this.currentObjectType = obj.objectType;
    }
    /**
     * The base implementation of this method sets the current type to be an empty string. You can override this
     * method to implement more sophisticated scenarios.
     */
    reset() {
        this.currentType = '';
    }
    /**
     * Invoked after an inspector update. You can override this method to update your UI if you need to.
     * @param surface
     */
    afterUpdate(surface) { }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: InspectorComponent, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: InspectorComponent, inputs: { surfaceId: "surfaceId", showCloseButton: "showCloseButton" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: InspectorComponent, decorators: [{
            type: Directive
        }], propDecorators: { surfaceId: [{
                type: Input
            }], showCloseButton: [{
                type: Input
            }] } });

/*
 * Public API Surface of browser-ui-angular
 * @packageDocumentation
 * @groupDescription Components
 * Available Angular components.
 */
function stub() { } //DO NOT REMOVE

/**
 * Generated bundle index. Do not edit.
 */

export { AngularComponentOverlayType, BaseAngularOverlayComponent, BaseGroupComponent, BaseNodeComponent, BasePortComponent, BrowserUIAngular, ControlsComponent, DEFAULT_ANGULAR_SURFACE_ID, DEFAULT_ANGULAR_TOOLKIT_ID, DEFAULT_SHAPE_LIBRARY_ID, DragDropComponent, EdgeTypePickerComponent, ExportControlsComponent, InspectorComponent, LegacyBaseNodeComponent, LegacyBasePortComponent, MiniviewComponent, ShapeLibraryComponent, ShapeLibraryPaletteComponent, SurfaceComponent, SurfaceDropComponent, jsPlumbService, jsPlumbToolkitModule };
//# sourceMappingURL=jsplumbtoolkit-browser-ui-angular.mjs.map

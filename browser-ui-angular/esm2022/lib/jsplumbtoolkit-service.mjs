import { Injectable } from "@angular/core";
import { BrowserUIBase, EVENT_DATA_LOAD_END, EVENT_NODE_ADDED, EVENT_GROUP_ADDED, log, MiniviewPlugin, ShapeLibraryImpl, SvgExporter, SvgExporterUI, ImageExporter, ImageExporterUI } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_TOOLKIT_ID, DEFAULT_SHAPE_LIBRARY_ID } from "./common";
import * as i0 from "@angular/core";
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
export class BrowserUIAngular extends BrowserUIBase {
    render(container, options) {
        log("render called directly on BrowserUIAngular class: should not happen. Surface component should use internal render.");
        return null;
    }
}
/**
 * The jsPlumbService provides the core of the Angular integration, offering methods to create and retrieve instances of the Toolkit.
 * @group Services
 */
export class jsPlumbService {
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoianNwbHVtYnRvb2xraXQtc2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2pzcGx1bWJ0b29sa2l0LXNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFDLFVBQVUsRUFBQyxNQUFNLGVBQWUsQ0FBQTtBQUN4QyxPQUFPLEVBQ0wsYUFBYSxFQUliLG1CQUFtQixFQUNuQixnQkFBZ0IsRUFFaEIsaUJBQWlCLEVBQ2pCLEdBQUcsRUFDSCxjQUFjLEVBRWQsZ0JBQWdCLEVBUWhCLFdBQVcsRUFDWCxhQUFhLEVBQ2IsYUFBYSxFQUViLGVBQWUsRUFDaEIsTUFBTSw0QkFBNEIsQ0FBQTtBQUNuQyxPQUFPLEVBQUMsMEJBQTBCLEVBQUUsd0JBQXdCLEVBQUMsTUFBTSxVQUFVLENBQUE7O0FBRzdFLE1BQU0sUUFBUSxHQUFpQyxFQUFFLENBQUM7QUFDbEQsTUFBTSxRQUFRLEdBQTJCLEVBQUUsQ0FBQztBQUM1QyxNQUFNLFNBQVMsR0FBa0MsRUFBRSxDQUFDO0FBQ3BELE1BQU0sV0FBVyxHQUEwQyxFQUFFLENBQUM7QUFDOUQsTUFBTSxxQkFBcUIsR0FBNEMsRUFBRSxDQUFDO0FBRTFFLFNBQVMsb0JBQW9CLENBQUMsU0FBZ0IsRUFBRSxLQUFZLEVBQUUsRUFBeUI7SUFDbkYscUJBQXFCLENBQUMsU0FBUyxDQUFDLEdBQUcscUJBQXFCLENBQUMsU0FBUyxDQUFDLElBQUksRUFBRSxDQUFDO0lBQzFFLHFCQUFxQixDQUFDLFNBQVMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsQ0FBQztJQUM3QyxRQUFRLENBQUMsU0FBUyxDQUFDLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUE7QUFDdkQsQ0FBQztBQUVELFNBQVMsb0JBQW9CLENBQUMsU0FBZ0I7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c291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtJbmplY3RhYmxlfSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge1xuICBCcm93c2VyVUlCYXNlLFxuICBTdXJmYWNlLFxuICBTdXJmYWNlT3B0aW9ucyxcbiAgU3VyZmFjZVJlbmRlck9wdGlvbnMsXG4gIEVWRU5UX0RBVEFfTE9BRF9FTkQsXG4gIEVWRU5UX05PREVfQURERUQsXG4gIEpzUGx1bWJUb29sa2l0T3B0aW9ucyxcbiAgRVZFTlRfR1JPVVBfQURERUQsXG4gIGxvZyxcbiAgTWluaXZpZXdQbHVnaW4sXG4gIE1pbml2aWV3UGx1Z2luT3B0aW9ucyxcbiAgU2hhcGVMaWJyYXJ5SW1wbCxcbiAgU2hhcGVTZXQsXG4gIE9iamVjdERhdGEsXG4gIFN2Z0V4cG9ydE9wdGlvbnMsXG4gIFNoYXBlTGlicmFyeSxcbiAgU3ZnRXhwb3J0VUlPcHRpb25zLFxuICBJbWFnZUV4cG9ydE9wdGlvbnMsXG4gIEltYWdlRXhwb3J0VUlPcHRpb25zLFxuICBTdmdFeHBvcnRlcixcbiAgU3ZnRXhwb3J0ZXJVSSxcbiAgSW1hZ2VFeHBvcnRlcixcbiAgSW1hZ2VSZWFkeUZ1bmN0aW9uLFxuICBJbWFnZUV4cG9ydGVyVUlcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7REVGQVVMVF9BTkdVTEFSX1RPT0xLSVRfSUQsIERFRkFVTFRfU0hBUEVfTElCUkFSWV9JRH0gZnJvbSBcIi4vY29tbW9uXCJcblxuXG5jb25zdCB0b29sa2l0czpSZWNvcmQ8c3RyaW5nLCBCcm93c2VyVUlCYXNlPiA9IHt9O1xuY29uc3Qgc3VyZmFjZXM6UmVjb3JkPHN0cmluZywgU3VyZmFjZT4gPSB7fTtcbmNvbnN0IG1pbml2aWV3czpSZWNvcmQ8c3RyaW5nLCBNaW5pdmlld1BsdWdpbj4gPSB7fTtcbmNvbnN0IF93b3JrUXVldWVzOlJlY29yZDxzdHJpbmcsIEFycmF5PFtGdW5jdGlvbiwgYW55XT4+ID0ge307XG5jb25zdCBfc3VyZmFjZUV2ZW50SGFuZGxlcnM6UmVjb3JkPHN0cmluZywgUmVjb3JkPHN0cmluZywgRnVuY3Rpb24+PiA9IHt9O1xuXG5mdW5jdGlvbiBfYWRkQVN1cmZhY2VMaXN0ZW5lcihzdXJmYWNlSWQ6c3RyaW5nLCBldmVudDpzdHJpbmcsIGZuOihhOmFueSwgZT86YW55KSA9PiBhbnkpIHtcbiAgICBfc3VyZmFjZUV2ZW50SGFuZGxlcnNbc3VyZmFjZUlkXSA9IF9zdXJmYWNlRXZlbnRIYW5kbGVyc1tzdXJmYWNlSWRdIHx8IHt9O1xuICAgIF9zdXJmYWNlRXZlbnRIYW5kbGVyc1tzdXJmYWNlSWRdW2V2ZW50XSA9IGZuO1xuICAgIHN1cmZhY2VzW3N1cmZhY2VJZF0udG9vbGtpdEluc3RhbmNlLmJpbmQoZXZlbnQsIGZuKVxufVxuXG5mdW5jdGlvbiBfYWRkU3VyZmFjZUxpc3RlbmVycyhzdXJmYWNlSWQ6c3RyaW5nKSB7XG4gICAgY29uc3QgZGxlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICBzZXRUaW1lb3V0KG1pbml2aWV3c1tzdXJmYWNlSWRdLmludmFsaWRhdGUsIDApO1xuICAgIH0uYmluZCh0aGlzKTtcblxuICAgIGNvbnN0IG5hID0gZnVuY3Rpb24gKHBhcmFtczphbnkpIHtcbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICBtaW5pdmlld3Nbc3VyZmFjZUlkXS5pbnZhbGlkYXRlKHBhcmFtcy5ub2RlLmlkKTtcbiAgICAgICAgfSwgMCk7XG4gICAgfS5iaW5kKHRoaXMpO1xuXG4gICAgY29uc3QgZ2EgPSBmdW5jdGlvbiAocGFyYW1zOmFueSkge1xuICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIG1pbml2aWV3c1tzdXJmYWNlSWRdLmludmFsaWRhdGUocGFyYW1zLmdyb3VwLmlkKTtcbiAgICAgICAgfSwgMCk7XG4gICAgfS5iaW5kKHRoaXMpO1xuXG4gICAgX2FkZEFTdXJmYWNlTGlzdGVuZXIoc3VyZmFjZUlkLCBFVkVOVF9EQVRBX0xPQURfRU5ELCBkbGUpO1xuXG4gICAgX2FkZEFTdXJmYWNlTGlzdGVuZXIoc3VyZmFjZUlkLCBFVkVOVF9OT0RFX0FEREVELCBuYSk7XG5cbiAgICBfYWRkQVN1cmZhY2VMaXN0ZW5lcihzdXJmYWNlSWQsIEVWRU5UX0dST1VQX0FEREVELCBnYSk7XG59XG5cbi8qKlxuICogT3B0aW9ucyBmb3IgU1ZHIGV4cG9ydC5cbiAqIEBncm91cCBTZXJ2aWNlc1xuICovXG5leHBvcnQgaW50ZXJmYWNlIEFuZ3VsYXJTdmdFeHBvcnRPcHRpb25zPFQgZXh0ZW5kcyBPYmplY3REYXRhPiBleHRlbmRzIFN2Z0V4cG9ydE9wdGlvbnMge1xuICAvKipcbiAgICogU3VyZmFjZSB0byBleHBvcnRcbiAgICovXG4gIHN1cmZhY2U6U3VyZmFjZVxuICAvKipcbiAgICogT3B0aW9uYWwgU2hhcGVMaWJyYXJ5IHRvIHVzZS4gSWYgbm90IHN1cHBsaWVkLCBzdXBwbHkgYHNoYXBlTGlicmFyeUlkYCAtIG9yIGVuc3VyZSB0aGUgU3VyZmFjZSB5b3UgYXJlIGV4cG9ydGluZyBoYXMgYSBTaGFwZUxpYnJhcnkgcmVnaXN0ZXJlZCBvbiBpdC5cbiAgICovXG4gIHNoYXBlTGlicmFyeT86U2hhcGVMaWJyYXJ5PFQ+XG4gIC8qKlxuICAgKiBPcHRpb25hbCBJRCBvZiBhIFNoYXBlTGlicmFyeSB0byB1c2UgLSBtdXN0IGhhdmUgYmVlbiByZWdpc3RlcmVkIG9uIHRoZSBqc1BsdW1iIEFuZ3VsYXIgc2VydmljZSB2aWEgdGhlIGByZWdpc3RlclNoYXBlTGlicmFyeWAgbWV0aG9kLiBJZiBub3Qgc3VwcGxpZWQsXG4gICAqIHN1cHBseSBgc2hhcGVMaWJyYXJ5YCAtIG9yIGVuc3VyZSB0aGUgU3VyZmFjZSB5b3UgYXJlIGV4cG9ydGluZyBoYXMgYSBTaGFwZUxpYnJhcnkgcmVnaXN0ZXJlZCBvbiBpdC5cbiAgICovXG4gIHNoYXBlTGlicmFyeUlkPzpzdHJpbmdcbn1cblxuLyoqXG4gKiBPcHRpb25zIGZvciBzaG93aW5nIHRoZSBTVkcgZXhwb3J0IFVJLlxuICogQGdyb3VwIFNlcnZpY2VzXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQW5ndWxhclN2Z0V4cG9ydFVJT3B0aW9uczxUIGV4dGVuZHMgT2JqZWN0RGF0YT4gZXh0ZW5kcyBTdmdFeHBvcnRVSU9wdGlvbnN7XG4gIC8qKlxuICAgKiBTdXJmYWNlIHRvIGV4cG9ydFxuICAgKi9cbiAgc3VyZmFjZTpTdXJmYWNlXG4gIC8qKlxuICAgKiBPcHRpb25hbCBTaGFwZUxpYnJhcnkgdG8gdXNlLiBJZiBub3Qgc3VwcGxpZWQsIHN1cHBseSBgc2hhcGVMaWJyYXJ5SWRgIC0gb3IgZW5zdXJlIHRoZSBTdXJmYWNlIHlvdSBhcmUgZXhwb3J0aW5nIGhhcyBhIFNoYXBlTGlicmFyeSByZWdpc3RlcmVkIG9uIGl0LlxuICAgKi9cbiAgc2hhcGVMaWJyYXJ5PzpTaGFwZUxpYnJhcnk8VD5cbiAgLyoqXG4gICAqIE9wdGlvbmFsIElEIG9mIGEgU2hhcGVMaWJyYXJ5IHRvIHVzZSAtIG11c3QgaGF2ZSBiZWVuIHJlZ2lzdGVyZWQgb24gdGhlIGpzUGx1bWIgQW5ndWxhciBzZXJ2aWNlIHZpYSB0aGUgYHJlZ2lzdGVyU2hhcGVMaWJyYXJ5YCBtZXRob2QuIElmIG5vdCBzdXBwbGllZCxcbiAgICogc3VwcGx5IGBzaGFwZUxpYnJhcnlgIC0gb3IgZW5zdXJlIHRoZSBTdXJmYWNlIHlvdSBhcmUgZXhwb3J0aW5nIGhhcyBhIFNoYXBlTGlicmFyeSByZWdpc3RlcmVkIG9uIGl0LlxuICAgKi9cbiAgc2hhcGVMaWJyYXJ5SWQ/OnN0cmluZ1xufVxuXG4vKipcbiAqIE9wdGlvbnMgZm9yIGltYWdlIGV4cG9ydCBmcm9tIHNvbWUgU3VyZmFjZS5cbiAqIEBncm91cCBTZXJ2aWNlc1xuICovXG5leHBvcnQgaW50ZXJmYWNlIEFuZ3VsYXJJbWFnZUV4cG9ydE9wdGlvbnM8VCBleHRlbmRzIE9iamVjdERhdGE+IGV4dGVuZHMgSW1hZ2VFeHBvcnRPcHRpb25zIHtcbiAgLyoqXG4gICAqIFN1cmZhY2UgdG8gZXhwb3J0XG4gICAqL1xuICBzdXJmYWNlOlN1cmZhY2VcbiAgLyoqXG4gICAqIE9wdGlvbmFsIFNoYXBlTGlicmFyeSB0byB1c2UuIElmIG5vdCBzdXBwbGllZCwgc3VwcGx5IGBzaGFwZUxpYnJhcnlJZGAgLSBvciBlbnN1cmUgdGhlIFN1cmZhY2UgeW91IGFyZSBleHBvcnRpbmcgaGFzIGEgU2hhcGVMaWJyYXJ5IHJlZ2lzdGVyZWQgb24gaXQuXG4gICAqL1xuICBzaGFwZUxpYnJhcnk/OlNoYXBlTGlicmFyeTxUPlxuICAvKipcbiAgICogT3B0aW9uYWwgSUQgb2YgYSBTaGFwZUxpYnJhcnkgdG8gdXNlIC0gbXVzdCBoYXZlIGJlZW4gcmVnaXN0ZXJlZCBvbiB0aGUganNQbHVtYiBBbmd1bGFyIHNlcnZpY2UgdmlhIHRoZSBgcmVnaXN0ZXJTaGFwZUxpYnJhcnlgIG1ldGhvZC4gSWYgbm90IHN1cHBsaWVkLFxuICAgKiBzdXBwbHkgYHNoYXBlTGlicmFyeWAgLSBvciBlbnN1cmUgdGhlIFN1cmZhY2UgeW91IGFyZSBleHBvcnRpbmcgaGFzIGEgU2hhcGVMaWJyYXJ5IHJlZ2lzdGVyZWQgb24gaXQuXG4gICAqL1xuICBzaGFwZUxpYnJhcnlJZD86c3RyaW5nXG59XG5cbi8qKlxuICogT3B0aW9ucyBmb3Igc2hvd2luZyB0aGUgaW1hZ2UgZXhwb3J0IFVJLlxuICogQGdyb3VwIFNlcnZpY2VzXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQW5ndWxhckltYWdlRXhwb3J0VUlPcHRpb25zPFQgZXh0ZW5kcyBPYmplY3REYXRhPiBleHRlbmRzIEltYWdlRXhwb3J0VUlPcHRpb25zIHtcbiAgLyoqXG4gICAqIFN1cmZhY2UgdG8gZXhwb3J0XG4gICAqL1xuICBzdXJmYWNlOlN1cmZhY2VcbiAgLyoqXG4gICAqIE9wdGlvbmFsIFNoYXBlTGlicmFyeSB0byB1c2UuIElmIG5vdCBzdXBwbGllZCwgc3VwcGx5IGBzaGFwZUxpYnJhcnlJZGAgLSBvciBlbnN1cmUgdGhlIFN1cmZhY2UgeW91IGFyZSBleHBvcnRpbmcgaGFzIGEgU2hhcGVMaWJyYXJ5IHJlZ2lzdGVyZWQgb24gaXQuXG4gICAqL1xuICBzaGFwZUxpYnJhcnk/OlNoYXBlTGlicmFyeTxUPlxuICAvKipcbiAgICogT3B0aW9uYWwgSUQgb2YgYSBTaGFwZUxpYnJhcnkgdG8gdXNlIC0gbXVzdCBoYXZlIGJlZW4gcmVnaXN0ZXJlZCBvbiB0aGUganNQbHVtYiBBbmd1bGFyIHNlcnZpY2UgdmlhIHRoZSBgcmVnaXN0ZXJTaGFwZUxpYnJhcnlgIG1ldGhvZC4gSWYgbm90IHN1cHBsaWVkLFxuICAgKiBzdXBwbHkgYHNoYXBlTGlicmFyeWAgLSBvciBlbnN1cmUgdGhlIFN1cmZhY2UgeW91IGFyZSBleHBvcnRpbmcgaGFzIGEgU2hhcGVMaWJyYXJ5IHJlZ2lzdGVyZWQgb24gaXQuXG4gICAqL1xuICBzaGFwZUxpYnJhcnlJZD86c3RyaW5nXG59XG5cbi8qKlxuICogQW5ndWxhciBzcGVjaWZpYyByZW5kZXJlci4gVGhpcyBpcyB0aGUgdW5kZXJseWluZyBtb2RlbCBpbnN0YW5jZSB0aGF0IGEgc3VyZmFjZSBjb21wb25lbnQgaXMgYXR0YWNoZWQgdG8uXG4gKiBAcHVibGljXG4gKi9cbmV4cG9ydCBjbGFzcyBCcm93c2VyVUlBbmd1bGFyIGV4dGVuZHMgQnJvd3NlclVJQmFzZSB7XG4gICAgcmVuZGVyKGNvbnRhaW5lcjpFbGVtZW50LCBvcHRpb25zPzpTdXJmYWNlUmVuZGVyT3B0aW9ucyk6U3VyZmFjZSB7XG4gICAgICAgIGxvZyhcInJlbmRlciBjYWxsZWQgZGlyZWN0bHkgb24gQnJvd3NlclVJQW5ndWxhciBjbGFzczogc2hvdWxkIG5vdCBoYXBwZW4uIFN1cmZhY2UgY29tcG9uZW50IHNob3VsZCB1c2UgaW50ZXJuYWwgcmVuZGVyLlwiKVxuICAgICAgICByZXR1cm4gbnVsbFxuICAgIH1cbn1cblxuLyoqXG4gKiBUaGUganNQbHVtYlNlcnZpY2UgcHJvdmlkZXMgdGhlIGNvcmUgb2YgdGhlIEFuZ3VsYXIgaW50ZWdyYXRpb24sIG9mZmVyaW5nIG1ldGhvZHMgdG8gY3JlYXRlIGFuZCByZXRyaWV2ZSBpbnN0YW5jZXMgb2YgdGhlIFRvb2xraXQuXG4gKiBAZ3JvdXAgU2VydmljZXNcbiAqL1xuQEluamVjdGFibGUoKVxuZXhwb3J0IGNsYXNzIGpzUGx1bWJTZXJ2aWNlIHtcblxuICAvKipcbiAgICogZGF0YXN0b3JlIGZvciB1c2VyIHNldCB2YWx1ZXMuXG4gICAqL1xuICBwcml2YXRlIGRhdGE6TWFwPHN0cmluZywgYW55PiA9IG5ldyBNYXAoKVxuXG4gICAgLyoqXG4gICAgICogQ3JlYXRlIChvciBnZXQgaWYgZXhpc3RpbmcpIGEgVG9vbGtpdCBpbnN0YW5jZS5cbiAgICAgKiBAcGFyYW0gaWQgSUQgb2YgdGhlIGluc3RhbmNlIHRvIGVpdGhlciBjcmVhdGUgb3IgcmV0cmlldmUuIElmIHlvdSBkbyBub3Qgc3VwcGx5IHRoaXMsIHRoZSBkZWZhdWx0IFRvb2xraXQgSUQgd2lsbCBiZSB1c2VkLlxuICAgICAqIEBwYXJhbSBwYXJhbXMgT3B0aW9uYWwgY29uc3RydWN0b3Igb3B0aW9ucyBmb3IgdGhlIFRvb2xraXQgaW5zdGFuY2UuXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIGdldFRvb2xraXQoaWQ/OnN0cmluZywgcGFyYW1zPzpKc1BsdW1iVG9vbGtpdE9wdGlvbnMpOkJyb3dzZXJVSUFuZ3VsYXIge1xuXG4gICAgICAgIGlkID0gaWQgfHwgREVGQVVMVF9BTkdVTEFSX1RPT0xLSVRfSURcblxuICAgICAgICBpZiAoIXRvb2xraXRzW2lkXSkge1xuICAgICAgICAgICAgdG9vbGtpdHNbaWRdID0gbmV3IEJyb3dzZXJVSUFuZ3VsYXIocGFyYW1zIHx8IHt9KVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRvb2xraXRzW2lkXVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFJlZ2lzdGVycyBhIHN1cmZhY2UuIFRoaXMgbWV0aG9kIGlzIGZvciBpbnRlcm5hbCB1c2UuXG4gICAgICogQHBhcmFtIGlkXG4gICAgICogQHBhcmFtIHN1cmZhY2VcbiAgICAgKiBAaW50ZXJuYWxcbiAgICAgKi9cbiAgICBhZGRTdXJmYWNlKGlkOnN0cmluZywgc3VyZmFjZTpTdXJmYWNlKSB7XG4gICAgICAgIHN1cmZhY2VzW2lkXSA9IHN1cmZhY2VcbiAgICAgICAgX3N1cmZhY2VFdmVudEhhbmRsZXJzW2lkXSA9IHt9XG4gICAgICAgIDsoc3VyZmFjZSBhcyBhbnkpLl9uZ0lkID0gaWRcbiAgICAgICAgaWYgKF93b3JrUXVldWVzW2lkXSkge1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBfd29ya1F1ZXVlc1tpZF0ubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICBfd29ya1F1ZXVlc1tpZF1baV1bMF0oc3VyZmFjZSwgX3dvcmtRdWV1ZXNbaWRdW2ldWzFdKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgICAgICBsb2coXCJDYW5ub3QgY3JlYXRlIGNvbXBvbmVudCBcIiArIGUpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGRlbGV0ZSBfd29ya1F1ZXVlc1tpZF07XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogUmVtb3ZlcyB0aGUgZ2l2ZW4gc3VyZmFjZS4gRm9yIGludGVybmFsIHVzZS5cbiAgICAgKiBAcGFyYW0gaWRcbiAgICAgKiBAcGFyYW0gc3VyZmFjZVxuICAgICAqIEBpbnRlcm5hbFxuICAgICAqL1xuICAgIHJlbW92ZVN1cmZhY2UoaWQ6c3RyaW5nLCBzdXJmYWNlOlN1cmZhY2UpIHtcblxuICAgICAgICBmb3IgKGxldCBldmVudCBpbiBfc3VyZmFjZUV2ZW50SGFuZGxlcnNbaWRdKSB7XG4gICAgICAgICAgICBzdXJmYWNlLnRvb2xraXRJbnN0YW5jZS51bmJpbmQoZXZlbnQsIF9zdXJmYWNlRXZlbnRIYW5kbGVyc1tpZF1bZXZlbnRdKVxuICAgICAgICB9XG5cbiAgICAgICAgc3VyZmFjZS5kZXN0cm95KClcbiAgICAgICAgZGVsZXRlIHN1cmZhY2VzW2lkXVxuICAgICAgICBkZWxldGUgbWluaXZpZXdzW2lkXVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEdldHMgdGhlIHN1cmZhY2Ugd2l0aCB0aGUgZ2l2ZW4gaWQsIHBhc3NpbmcgaXQgdG8gdGhlIHN1cHBsaWVkIGNhbGxiYWNrIGZ1bmN0aW9uLiBJZiBhIHN1cmZhY2Ugd2l0aCB0aGUgZ2l2ZW4gSUQgZG9lc1xuICAgICAqIG5vdCBleGlzdCwgdGhlIHJlcXVlc3QgaXMgcXVldWVkLCBhbmQgdGhlbiBpZiBhIHN1cmZhY2Ugd2l0aCB0aGUgZ2l2ZW4gSUQgaXMgc3Vic2VxdWVudGx5IHJlZ2lzdGVyZWQsIGVhY2ggY2FsbGJhY2tcbiAgICAgKiBmb3IgdGhhdCBzdXJmYWNlIHJlZ2lzdGVyZWQgdmlhIHRoaXMgbWV0aG9kIGlzIGV4ZWN1dGVkIGluIHR1cm4uXG4gICAgICogQHBhcmFtIGlkIElEIG9mIHRoZSBzdXJmYWNlIHRvIHJldHJpZXZlXG4gICAgICogQHBhcmFtIGNhbGxiYWNrIEZ1bmN0aW9uIHRvIGNhbGwgd2hlbiB0aGUgc3VyZmFjZSBoYXMgYmVlbiByZXRyaWV2ZWQuXG4gICAgICogQHBhcmFtIF9wYXJhbXMgT3B0aW9uYWwgcGFyYW1ldGVycyB0byBwYXNzIGJhY2sgaW50byB0aGUgY2FsbGJhY2sgdXBvbiBzdWNjZXNzZnVsIHJldHJpZXZhbCBvZiB0aGUgc3VyZmFjZS5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgZ2V0U3VyZmFjZShpZDpzdHJpbmcsIGNhbGxiYWNrOihzdXJmYWNlOlN1cmZhY2UpPT52b2lkLCBfcGFyYW1zPzpTdXJmYWNlT3B0aW9ucykge1xuICAgICAgICBjb25zdCBzdXJmYWNlID0gc3VyZmFjZXNbaWRdXG4gICAgICAgIGlmIChzdXJmYWNlKSB7XG4gICAgICAgICAgICBjYWxsYmFjayhzdXJmYWNlKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgX3dvcmtRdWV1ZXNbaWRdID0gX3dvcmtRdWV1ZXNbaWRdIHx8IFtdXG4gICAgICAgICAgICBfd29ya1F1ZXVlc1tpZF0ucHVzaChbY2FsbGJhY2ssIF9wYXJhbXMgfHwge31dKVxuICAgICAgICB9XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBtaW5pdmlldyB0byB0aGUgc3VyZmFjZSB3aXRoIHRoZSBnaXZlbiBpZC4gRm9yIGludGVybmFsIHVzZS5cbiAgICAgKiBAcGFyYW0gc3VyZmFjZUlkXG4gICAgICogQHBhcmFtIHBhcmFtc1xuICAgICAqIEBpbnRlcm5hbFxuICAgICAqL1xuICAgIGFkZE1pbml2aWV3KHN1cmZhY2VJZDpzdHJpbmcsIHBhcmFtczpNaW5pdmlld1BsdWdpbk9wdGlvbnMpIHtcbiAgICAgICAgdGhpcy5nZXRTdXJmYWNlKHN1cmZhY2VJZCwgKHN1cmZhY2U6U3VyZmFjZSkgPT4ge1xuXG4gICAgICAgICAgICBsZXQgbWluaXZpZXcgPSBzdXJmYWNlLmFkZFBsdWdpbjxNaW5pdmlld1BsdWdpbj4oe1xuICAgICAgICAgICAgICAgIHR5cGU6IE1pbml2aWV3UGx1Z2luLnR5cGUsXG4gICAgICAgICAgICAgICAgb3B0aW9uczoge1xuICAgICAgICAgICAgICAgICAgICBjb250YWluZXI6IHBhcmFtcy5jb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgIGVsZW1lbnRGaWx0ZXI6IHBhcmFtcy5lbGVtZW50RmlsdGVyLFxuICAgICAgICAgICAgICAgICAgICB0eXBlRnVuY3Rpb246cGFyYW1zLnR5cGVGdW5jdGlvblxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBtaW5pdmlld3Nbc3VyZmFjZUlkXSA9IG1pbml2aWV3XG4gICAgICAgICAgICBfYWRkU3VyZmFjZUxpc3RlbmVycyhzdXJmYWNlSWQpXG5cbiAgICAgICAgfSwgbnVsbClcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBTdG9yZSBhbiBhcmJpdHJhcnkgdmFsdWUgb24gdGhlIHNlcnZpY2UuXG4gICAgICogQHBhcmFtIGtleVxuICAgICAqIEBwYXJhbSB2YWx1ZVxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICBzdG9yZTxUPihrZXk6c3RyaW5nLCB2YWx1ZTpUKSB7XG4gICAgICB0aGlzLmRhdGEuc2V0KGtleSwgdmFsdWUpXG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogUmV0cmlldmUgYW4gYXJiaXRyYXJ5IHZhbHVlIGZyb20gdGhlIHNlcnZpY2UuXG4gICAgICogQHBhcmFtIGtleVxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICByZXRyaWV2ZTxUPihrZXk6c3RyaW5nKTpUIHtcbiAgICAgIHJldHVybiB0aGlzLmRhdGEuZ2V0KGtleSlcbiAgICB9XG5cbiAgLyoqXG4gICAqIFJlZ2lzdGVyIGEgc2hhcGUgbGlicmFyeS4gQSBjb252ZW5pZW5jZSBtZXRob2QgdGhhdCBjcmVhdGVzIGEgc2hhcGUgbGlicmFyeSBhbmQgc3RvcmVzIGl0XG4gICAqIEBwYXJhbSBzaGFwZVNldHMgdGhlIFNoYXBlcyBzZXRzIHRvIHJlZ2lzdGVyXG4gICAqIEBwYXJhbSBrZXkgS2V5IHRvIHJlZ2lzdGVyIHRoZSBzaGFwZSBsaWJyYXJ5IHdpdGguIElmIHlvdSBvbWl0IHRoaXMsIHRoZSBkZWZhdWx0IGlkIHdpbGwgYmUgdXNlZC4gSWYgeW91IGNhbGwgdGhpc1xuICAgKiBtZXRob2QgbXVsdGlwbGUgdGltZXMgd2l0aG91dCBwcm92aWRpbmcgYSBga2V5YCwgdGhlIHNlcnZpY2Ugd2lsbCBqdXN0IG92ZXJ3cml0ZSB3aGF0IHlvdSBwcmV2aW91c2x5IHN0b3JlZC5cbiAgICogQHBhcmFtIHR5cGVQYXJhbWV0ZXIgVGhlIHByb3BlcnR5IHRvIHVzZSB0byBtYXAgYW4gb2JqZWN0J3MgdHlwZS4gRGVmYXVsdHMgdG8gXCJ0eXBlXCIuXG4gICAqIEBwYXJhbSBjYXRlZ29yeVBhcmFtZXRlciBUaGUgcHJvcGVydHkgdG8gdXNlIHRvIG1hcCBhbiBvYmplY3QncyBjYXRlZ29yeSAoaWUgd2hpY2ggc2hhcGUgc2V0IHRvIHVzZSkuIERlZmF1bHRzIHRvIFwiY2F0ZWdvcnlcIi5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgcmVnaXN0ZXJTaGFwZUxpYnJhcnk8VCBleHRlbmRzIE9iamVjdERhdGE+KHNoYXBlU2V0czpBcnJheTxTaGFwZVNldD4sIGtleT86c3RyaW5nLCB0eXBlUGFyYW1ldGVyPzpzdHJpbmcsIGNhdGVnb3J5UGFyYW1ldGVyPzpzdHJpbmcpOnZvaWQge1xuXG4gICAgdGhpcy5zdG9yZTxTaGFwZUxpYnJhcnlJbXBsPFQ+PihrZXkgfHwgREVGQVVMVF9TSEFQRV9MSUJSQVJZX0lELCBuZXcgU2hhcGVMaWJyYXJ5SW1wbChzaGFwZVNldHMsIHtcbiAgICAgIHR5cGVQYXJhbWV0ZXIsIGNhdGVnb3J5UGFyYW1ldGVyXG4gICAgfSkpXG4gIH1cblxuICAvKipcbiAgICogUmV0cmlldmUgYSBzaGFwZSBsaWJyYXJ5LiBBIGNvbnZlbmllbmNlIG1ldGhvZCB0aGF0IHByZWZpeGVzIHRoZSBnaXZlbiBrZXkgYW5kIHRoZW4gY2FsbHMgYHJldHJpZXZlYC5cbiAgICogQHBhcmFtIGtleSBLZXkgdXNlZCB0byByZWdpc3RlciB0aGUgc2hhcGUgbGlicmFyeS4gSWYgb21pdHRlZCwgdGhlIGRlZmF1bHQgc2hhcGUgbGlicmFyeSBrZXkgd2lsbCBiZSB1c2VkLlxuICAgKiBAcHVibGljXG4gICAqL1xuICByZXRyaWV2ZVNoYXBlTGlicmFyeTxUIGV4dGVuZHMgT2JqZWN0RGF0YT4oa2V5PzpzdHJpbmcpOlNoYXBlTGlicmFyeUltcGw8VD4ge1xuICAgIHJldHVybiB0aGlzLnJldHJpZXZlPFNoYXBlTGlicmFyeUltcGw8VD4+KGtleSB8fCBERUZBVUxUX1NIQVBFX0xJQlJBUllfSUQpXG4gIH1cblxuICAvKipcbiAgICogRXhwb3J0IGFuIFNWRyBmcm9tIHNvbWUgU3VyZmFjZSwgdXNpbmcgZWl0aGVyIHRoZSBTaGFwZUxpYnJhcnkgcmVnaXN0ZXJlZCBvbiB0aGUgc3VyZmFjZSwgb3Igb25lIHJlZ2lzdGVyZWQgb24gdGhlIGpzUGx1bWIgQW5ndWxhciBzZXJ2aWNlLlxuICAgKiBAcGFyYW0gb3B0aW9uc1xuICAgKi9cbiAgZXhwb3J0U3ZnPFQgZXh0ZW5kcyBPYmplY3REYXRhPihvcHRpb25zOkFuZ3VsYXJTdmdFeHBvcnRPcHRpb25zPFQ+KSB7XG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5SWQgPSBvcHRpb25zLnNoYXBlTGlicmFyeUlkXG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5ID0gb3B0aW9ucy5zaGFwZUxpYnJhcnkgfHwgdGhpcy5yZXRyaWV2ZVNoYXBlTGlicmFyeShzaGFwZUxpYnJhcnlJZCkgfHwgb3B0aW9ucy5zdXJmYWNlLl8kX3NoYXBlTGlicmFyeVxuICAgIGlmIChzaGFwZUxpYnJhcnkgPT0gbnVsbCkge1xuICAgICAgbG9nKFwiQ2Fubm90IGV4cG9ydCBTVkcgLSBubyBzaGFwZSBsaWJyYXJ5IGZvdW5kXCIpXG4gICAgICByZXR1cm4ge1xuICAgICAgICB3aWR0aDowLCBoZWlnaHQ6MCwgc3ZnOlwiXCIsIGRhdGFVcmw6XCJcIiwgdmlld0JveE9ubHlTdmc6XCJcIlxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm4gbmV3IFN2Z0V4cG9ydGVyKG9wdGlvbnMuc3VyZmFjZSwgc2hhcGVMaWJyYXJ5KS5leHBvcnQob3B0aW9ucylcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogU2hvdyB0aGUgZXhwb3J0IFNWRyBVSSBmb3Igc29tZSBTdXJmYWNlLCB1c2luZyBlaXRoZXIgdGhlIFNoYXBlTGlicmFyeSByZWdpc3RlcmVkIG9uIHRoZSBzdXJmYWNlLCBvciBvbmUgcmVnaXN0ZXJlZCBvbiB0aGUganNQbHVtYiBBbmd1bGFyIHNlcnZpY2UuXG4gICAqIEBwYXJhbSBvcHRpb25zXG4gICAqL1xuICBzaG93U3ZnRXhwb3J0VUk8VCBleHRlbmRzIE9iamVjdERhdGE+KG9wdGlvbnM6QW5ndWxhclN2Z0V4cG9ydFVJT3B0aW9uczxUPikge1xuICAgIGNvbnN0IHNoYXBlTGlicmFyeUlkID0gb3B0aW9ucy5zaGFwZUxpYnJhcnlJZFxuICAgIGNvbnN0IHNoYXBlTGlicmFyeSA9IG9wdGlvbnMuc2hhcGVMaWJyYXJ5IHx8IHRoaXMucmV0cmlldmVTaGFwZUxpYnJhcnkoc2hhcGVMaWJyYXJ5SWQpIHx8IG9wdGlvbnMuc3VyZmFjZS5fJF9zaGFwZUxpYnJhcnlcbiAgICBpZiAoc2hhcGVMaWJyYXJ5ID09IG51bGwpIHtcbiAgICAgIGxvZyhcIkNhbm5vdCBpbml0IGV4cG9ydCBTVkcgVUkgLSBubyBzaGFwZSBsaWJyYXJ5IGZvdW5kXCIpXG4gICAgICByZXR1cm4ge1xuICAgICAgICB3aWR0aDowLCBoZWlnaHQ6MCwgc3ZnOlwiXCIsIGRhdGFVcmw6XCJcIiwgdmlld0JveE9ubHlTdmc6XCJcIlxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm4gbmV3IFN2Z0V4cG9ydGVyVUkob3B0aW9ucy5zdXJmYWNlLCBzaGFwZUxpYnJhcnkpLmV4cG9ydChvcHRpb25zKVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBFeHBvcnQgYW4gaW1hZ2UgZnJvbSBzb21lIFN1cmZhY2UsIHVzaW5nIGVpdGhlciB0aGUgU2hhcGVMaWJyYXJ5IHJlZ2lzdGVyZWQgb24gdGhlIHN1cmZhY2UsIG9yIG9uZSByZWdpc3RlcmVkIG9uIHRoZSBqc1BsdW1iIEFuZ3VsYXIgc2VydmljZS5cbiAgICogQHBhcmFtIG9wdGlvbnNcbiAgICovXG4gIGV4cG9ydEltYWdlPFQgZXh0ZW5kcyBPYmplY3REYXRhPihvcHRpb25zOkFuZ3VsYXJJbWFnZUV4cG9ydE9wdGlvbnM8VD4sIG9ucmVhZHk6SW1hZ2VSZWFkeUZ1bmN0aW9uKSB7XG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5SWQgPSBvcHRpb25zLnNoYXBlTGlicmFyeUlkXG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5ID0gb3B0aW9ucy5zaGFwZUxpYnJhcnkgfHwgdGhpcy5yZXRyaWV2ZVNoYXBlTGlicmFyeShzaGFwZUxpYnJhcnlJZCkgfHwgb3B0aW9ucy5zdXJmYWNlLl8kX3NoYXBlTGlicmFyeVxuICAgIGlmIChzaGFwZUxpYnJhcnkgPT0gbnVsbCkge1xuICAgICAgbG9nKFwiQ2Fubm90IGV4cG9ydCBpbWFnZSAtIG5vIHNoYXBlIGxpYnJhcnkgZm91bmRcIilcbiAgICB9IGVsc2Uge1xuICAgICAgbmV3IEltYWdlRXhwb3J0ZXIob3B0aW9ucy5zdXJmYWNlLCBzaGFwZUxpYnJhcnkpLmV4cG9ydChvcHRpb25zLCBvbnJlYWR5KVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBTaG93IHRoZSBpbWFnZSBleHBvcnQgVUkgZm9yIHNvbWUgU3VyZmFjZSwgdXNpbmcgZWl0aGVyIHRoZSBTaGFwZUxpYnJhcnkgcmVnaXN0ZXJlZCBvbiB0aGUgc3VyZmFjZSwgb3Igb25lIHJlZ2lzdGVyZWQgb24gdGhlIGpzUGx1bWIgQW5ndWxhciBzZXJ2aWNlLlxuICAgKiBAcGFyYW0gb3B0aW9uc1xuICAgKi9cbiAgc2hvd0ltYWdlRXhwb3J0VUk8VCBleHRlbmRzIE9iamVjdERhdGE+KG9wdGlvbnM6QW5ndWxhckltYWdlRXhwb3J0VUlPcHRpb25zPFQ+KSB7XG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5SWQgPSBvcHRpb25zLnNoYXBlTGlicmFyeUlkXG4gICAgY29uc3Qgc2hhcGVMaWJyYXJ5ID0gb3B0aW9ucy5zaGFwZUxpYnJhcnkgfHwgdGhpcy5yZXRyaWV2ZVNoYXBlTGlicmFyeShzaGFwZUxpYnJhcnlJZCkgfHwgb3B0aW9ucy5zdXJmYWNlLl8kX3NoYXBlTGlicmFyeVxuICAgIGlmIChzaGFwZUxpYnJhcnkgPT0gbnVsbCkge1xuICAgICAgbG9nKFwiQ2Fubm90IGluaXQgZXhwb3J0IGltYWdlIFVJIC0gbm8gc2hhcGUgbGlicmFyeSBmb3VuZFwiKVxuICAgIH0gZWxzZSB7XG4gICAgICBuZXcgSW1hZ2VFeHBvcnRlclVJKG9wdGlvbnMuc3VyZmFjZSwgc2hhcGVMaWJyYXJ5KS5leHBvcnQob3B0aW9ucylcbiAgICB9XG4gIH1cblxuICBleHBvcnRQTkc8VCBleHRlbmRzIE9iamVjdERhdGE+KG9wdGlvbnM6QW5ndWxhckltYWdlRXhwb3J0T3B0aW9uczxUPiwgb25yZWFkeTpJbWFnZVJlYWR5RnVuY3Rpb24pIHtcbiAgICBvcHRpb25zLnR5cGUgPSBcImltYWdlL3BuZ1wiXG4gICAgdGhpcy5leHBvcnRJbWFnZShvcHRpb25zLCBvbnJlYWR5KVxuICB9XG5cbiAgZXhwb3J0SlBHPFQgZXh0ZW5kcyBPYmplY3REYXRhPihvcHRpb25zOkFuZ3VsYXJJbWFnZUV4cG9ydE9wdGlvbnM8VD4sIG9ucmVhZHk6SW1hZ2VSZWFkeUZ1bmN0aW9uKSB7XG4gICAgb3B0aW9ucy50eXBlID0gXCJpbWFnZS9qcGVnXCJcbiAgICBvcHRpb25zLnF1YWxpdHkgPSBvcHRpb25zLnF1YWxpdHkgfHwgMS4wXG4gICAgdGhpcy5leHBvcnRJbWFnZShvcHRpb25zLCBvbnJlYWR5KVxuICB9XG59XG4iXX0=
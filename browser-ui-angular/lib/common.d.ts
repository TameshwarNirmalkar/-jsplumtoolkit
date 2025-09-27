import { SurfaceRenderOptions, SurfaceViewOptions, Vertex, ViewGroupOptions, ViewNodeOptions, ViewOptionsEntry, ViewPortOptions } from "@jsplumbtoolkit/browser-ui";
/**
 * The default value that will be used for a toolkit id.
 * @group Constants
 */
export declare const DEFAULT_ANGULAR_TOOLKIT_ID = "toolkit";
/**
 * The default value that will be used for a surface id.
 * @group Constants
 */
export declare const DEFAULT_ANGULAR_SURFACE_ID = "surface";
/**
 * Extension of node definition in a view that adds `component` and `inputs`.
 * @group Components
 */
export interface ViewNodeAngularOptions extends ViewNodeOptions {
    /**
     * Reference to the Angular component class used to render this node type. This is typed as `any` but this is because Typescript
     * resisted all of our efforts at defining what type this should be. It should be a Component that extends BaseNodeComponent.
     */
    component?: any;
    /**
    * Optional values to extract from the backing data and inject as inputs into the component.
    */
    inputs?: Record<string, string | ((v: Vertex) => string)>;
}
/**
 * Extension of group definition in a view that adds `component` and `inputs`.
 * @group Components
 */
export interface ViewGroupAngularOptions extends ViewNodeAngularOptions, ViewGroupOptions {
    /**
     * Reference to the Angular component class used to render this group type. This is typed as `any` but this is because Typescript
     * resisted all of our efforts at defining what type this should be. It should be a Component that extends BaseGroupComponent.
     */
    component?: any;
}
/**
 * Extension of port definition in a view that adds `component`.
 * @group Components
 */
export interface ViewPortAngularOptions extends ViewPortOptions {
    /**
     * Reference to the Angular component class used to render this port type. This is optional - some ports are just logical
     * constructs used to apply certain behaviour, and often ports are rendered as part of a node or group's template.
     *
     * As with the `ViewGroupAngularOptions` and `ViewNodeAngularOptions`, this is typed as `any` but this is because Typescript
     * resisted all of our efforts at defining what type this should be. It should be a Component that extends BasePortComponent.
     */
    component?: any;
}
/**
 * Extension of view options that allows for Angular components to be mapped to node, group and port types.
 * @group Components
 */
export interface AngularViewOptions extends SurfaceViewOptions {
    /**
     * Node mappings for the view.
     */
    nodes?: ViewOptionsEntry<ViewNodeAngularOptions>;
    /**
     * Group mappings for the view.
     */
    groups?: ViewOptionsEntry<ViewGroupAngularOptions>;
    /**
     * Port mappings for the view.
     */
    ports?: ViewOptionsEntry<ViewPortAngularOptions>;
}
/**
 * Render options for a Surface when used with Angular integration. Some values from the original SurfaceRenderOptions are not relevant.
 * @group Components
 */
export interface AngularRenderOptions extends Pick<SurfaceRenderOptions, Exclude<keyof SurfaceRenderOptions, ["view", "tags", "container", "directRender", "storePositionsInModel"]>> {
}
/**
 * The default ID of a shape library stored/retrieved on the surface. If your app only uses one shape library you wont need to
 * provide a shapeLibraryId to your shape palette or shape components.
 * @group Constants
 */
export declare const DEFAULT_SHAPE_LIBRARY_ID = "shapeLibrary";

import { InternalSurfacePluginOptions, SurfacePlugin } from "../browser-ui/plugins/surface-plugin";
import { JsPlumbToolkit } from "../core/toolkit";
import { Surface } from "../browser-ui/surface";
import { BrowserJsPlumbInstance } from "../ui-core/browser-ui-renderer/browser-jsplumb-instance";
import { Node, ObjectData, Group } from "../core/model/graph";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { ElasticGroupManager } from "../browser-ui/elastic-group-manager";
import { Grid } from "../core/util";
import { DrawingToolsPluginOptions } from "./definitions";
/**
 * This plugin provides a means for users to resize elements using handles positioned at each corner.
 * @group Plugins
 * @category Drawing Tools
 */
export declare class DrawingToolsPlugin implements SurfacePlugin {
    static type: string;
    surface: Surface;
    toolkit: JsPlumbToolkit;
    jsp: BrowserJsPlumbInstance;
    widthAtt: string;
    heightAtt: string;
    leftAtt: string;
    topAtt: string;
    xAxis: boolean;
    yAxis: boolean;
    resizeX: boolean;
    resizeY: boolean;
    onEdit: (o: Node | Group, surface: Surface, toolkit: JsPlumbToolkit) => any;
    onDemand: boolean;
    skeletons: Record<string, {
        el: BrowserElement;
        resizeX: boolean;
        resizeY: boolean;
    }>;
    private _viewportElement;
    private downAt;
    private handler;
    private toolkitDragObject;
    private x1;
    private x2;
    private y1;
    private y2;
    minimumHeight: number;
    minimumWidth: number;
    currentMinimumWidth: number;
    currentMinimumHeight: number;
    elasticGroupManager: ElasticGroupManager;
    ignoreGrid: boolean;
    grid: Grid;
    _constrainGroups: boolean;
    _moving: boolean;
    _payloadGenerator: (v: Node, p: ObjectData) => ObjectData;
    private resizeMethod;
    private bordersVisible;
    destroy(): void;
    initialise(surface: Surface, options: DrawingToolsPluginOptions & InternalSurfacePluginOptions): boolean;
    private _handleMouseDown;
    /**
     * Gets the origin and size of an element that is being managed by the Surface.
     * @param v Vertex Node/group to get position for.
     * @returns A RectangleXY if element was found, otherwise null.
     */
    private _getCoordinates;
    reset(): void;
    private _minWidth;
    private _minHeight;
    private _create;
    private _createSvg;
    private _remove;
    private _deselect;
    private _select;
    private _attachHtml;
    private _attachSvg;
    private _dim;
    _handleDragHandlers: Record<string, (dx: number, dy: number) => ObjectData>;
    _borderDragHandlers: Record<string, (dx: number, dy: number) => ObjectData>;
    edit(obj: any): void;
}

import { SurfacePluginOptions } from "../browser-ui/plugins/surface-plugin";
import { Group, Node, ObjectData } from "../core/model/graph";
import { Surface } from "../browser-ui/surface";
import { JsPlumbToolkit } from "../core/toolkit";
export declare const DRAWING_TOOLS_RESIZE_METHOD_BORDERS = "borders";
export declare const DRAWING_TOOLS_RESIZE_METHOD_HANDLES = "handles";
export type DrawingToolsResizeMethod = typeof DRAWING_TOOLS_RESIZE_METHOD_BORDERS | typeof DRAWING_TOOLS_RESIZE_METHOD_HANDLES;
/**
 * Options for the drawing tools plugin
 * @group Plugins
 * @category Drawing Tools
 */
export interface DrawingToolsPluginOptions extends SurfacePluginOptions {
    /**
     * Attribute to use for vertex width - defaults to 'width'
     */
    widthAttribute?: string;
    /**
     * Attribute to use for vertex height - defaults to 'height'
     */
    heightAttribute?: string;
    /**
     * Attribute to use for vertex left position - defaults to 'left'
     */
    leftAttribute?: string;
    /**
     * Attribute to use for vertex top position - defaults to 'top'
     */
    topAttribute?: string;
    /**
     * Optional callback invoked after an edit has occurred
     */
    onEdit?: (o: Node | Group, surface: Surface, toolkit: JsPlumbToolkit) => any;
    /**
     * Defaults to false, meaning the drawing tool plugin switches on whenever a new vertex is
     * selected.
     */
    onDemand?: boolean;
    /**
     * Minimum height the user can shrink a vertex to. Defaults to 30.
     */
    minimumHeight?: number;
    /**
     * Minimum width the user can shrink a vertex to. Defaults to 30.
     */
    minimumWidth?: number;
    /**
     * Defaults to false, meaning size changes conform to an underlying grid, if present
     */
    ignoreGrid?: boolean;
    /**
     * Defaults to true, meaning groups will not be shrunk to the point that one or more of their child vertices
     * is no longer visible.
     */
    constrainGroups?: boolean;
    resizeX?: boolean;
    resizeY?: boolean;
    /**
     * Method to use for resize - handles on the corners, or borders. Defaults to handles.
     */
    resizeMethod?: DrawingToolsResizeMethod;
    /**
     * When resizeMethod is "borders", set this to make the borders visible. Internally this just sets a CSS
     * class on the draw skeleton's parent DOM element, and the appearance of the borders is then controlled
     * via CSS.
     */
    bordersVisible?: boolean;
    /**
     * Optional helper method you can supply which will augment the changes being made by an update in the drawing tools.
     * @param p
     */
    payloadGenerator?: (v: Node, p: ObjectData) => ObjectData;
}
export declare const DEFAULT_MINIMUM_WIDTH = 30;
export declare const DEFAULT_MINIMUM_HEIGHT = 30;
/**
 * CSS class set on the element that is the parent of drag handles when in `handles` resize mode.
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_SKELETON = "jtk-draw-skeleton";
/**
 * CSS class set on the element that is the parent of drag handles when in `borders` resize mode.
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_SKELETON_BORDERS = "jtk-draw-skeleton-borders";
/**
 * CSS class set on the draw tool's main element for some vertex when `bordersVisible` is set to true and
 * the resize mode is {@link DRAWING_TOOLS_RESIZE_METHOD_BORDERS}
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_SKELETON_BORDERS_VISIBLE = "jtk-draw-skeleton-borders-visible";
/**
 * CSS class set on the resize handles
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_HANDLE = "jtk-draw-handle";
/**
 * CSS class set on the element dragger that is added to the middle of the element when the drawing
 * tools are active. The default stylesheet hides this element.
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_DRAG = "jtk-draw-drag";
/**
 * CSS class set on the top left corner resize handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_HANDLE_TL = "jtk-draw-handle-tl";
/**
 * CSS class set on the bottom left corner resize handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_HANDLE_BL = "jtk-draw-handle-bl";
/**
 * CSS class set on the top right corner resize handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_HANDLE_TR = "jtk-draw-handle-tr";
/**
 * CSS class set on the bottom right corner resize handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_HANDLE_BR = "jtk-draw-handle-br";
/**
 * CSS class set on the resize borders
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_BORDER = "jtk-draw-border";
/**
 * CSS class set on the bottom border handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_BORDER_BOTTOM = "jtk-draw-border-b";
/**
 * CSS class set on the top border handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_BORDER_TOP = "jtk-draw-border-t";
/**
 * CSS class set on the left border handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_BORDER_LEFT = "jtk-draw-border-l";
/**
 * CSS class set on the right border handle
 * @group CSS Classes
 * @category Drawing Tools Plugin
 */
export declare const CLASS_DRAW_BORDER_RIGHT = "jtk-draw-border-r";
export declare const ATT_JTK_X_RESIZE = "jtk-x-resize";
export declare const ATT_JTK_Y_RESIZE = "jtk-y-resize";
export declare const ATT_JTK_RESIZABLE = "jtk-resizable";
export declare const ATT_DATA_DIR = "data-dir";
export declare const ATT_DATA_NODE_ID = "data-node-id";

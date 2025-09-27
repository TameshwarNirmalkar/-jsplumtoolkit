import { ShapeLibrary } from "./shape-library-definitions";
import { Surface } from "../browser-ui/surface";
import { ObjectData, Vertex } from "../core/model/graph";
import { BrowserUiRecado } from "../browser-ui-templates-2/browser-ui-recado";
import { DataGeneratorFunction, DropManagerMode, DropTargetInfo, SurfaceDropManager } from "../drop/jsplumbtoolkit-drop";
import { Size } from "../core/util";
/**
 * Assigned to the parent element for one set of icons in the shape library palette
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SET = "jtk-shape-library-palette-set";
/**
 * Assigned to the root element for a shape library palette
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE = "jtk-shape-library-palette";
/**
 * Assigned to the drop-down that is shown when there are multiple shape sets in the palette
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SET_FILTER = "jtk-shape-library-palette-filter";
/**
 * Assigned to each shape icon in the palette
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SHAPE = "jtk-shape-library-palette-shape";
/**
 * Assigned to the label for each shape icon, if you have `showLabels:true` set.
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SHAPE_LABEL = "jtk-shape-library-palette-label";
/**
 * Assigned to the title element for a set of icons
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SET_TITLE = "jtk-shape-library-palette-set-title";
/**
 * When in `tap` mode, assigned to the currently selected shape.
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_SELECTED_SHAPE = "jtk-shape-library-palette-selected-shape";
/**
 * When in `tap` mode, this class is added to the lasso used to draw new vertices
 * @group CSS Classes
 * @category Shape Library Palette
 */
export declare const CLASS_PALETTE_VERTEX_DRAWING_LASSO = "jtk-shape-library-palette-lasso";
/**
 * Options for a shape library palette.
 * @group Shape Libraries
 */
export interface ShapeLibraryPaletteOptions<T extends ObjectData> {
    /**
     * The element to draw the palette into.
     */
    container: HTMLElement;
    /**
     * The shape library to render.
     * @deprecated From 6.41.0 you do not need to provide this; the palette gets it from the Surface it is attached to. Future versions will only get this from the Surface and this option will be removed.
     */
    shapeLibrary?: ShapeLibrary<T>;
    /**
     * Surface to attach the drag/drop to.
     */
    surface: Surface;
    /**
     * Optional size to use for dragged elements.
     */
    dragSize?: Size;
    /**
     * Optional fill color to use for dragged elements. This should be in RGB format, _not_ a color like 'white' or 'cyan' etc.
     */
    fill?: string;
    /**
     * Optional color to use for outline of dragged elements. Should be in RGB format.
     */
    outline?: string;
    /**
     * Message to use for the 'show all' option in the shape set drop down when there is more than one set of shapes.
     * Defaults to `Show all`.
     */
    showAllMessage?: string;
    /**
     * When true (which is the default), a newly dropped vertex will be set as the underlying Toolkit's selection.
     */
    selectAfterDrop?: boolean;
    /**
     * Stroke width to use for shapes dropped on canvas. Defaults to 2.
     */
    canvasStrokeWidth?: number;
    /**
     * Stroke width to use for shapes in palette. Defaults to 1.
     */
    paletteStrokeWidth?: number;
    /**
     * Optional data generator to allow you to specify initial data for some element to be dragged. Note that you cannot
     * override the object's `type` with this function. The palette will set the new object's type to match the type of
     * the element that the user is dragging from the palette.
     */
    dataGenerator?: DataGeneratorFunction<T>;
    /**
     * Optional size to use for icons. Defaults to 150x100 pixels. If you provide this but not `dragSize` this size will
     * also be used for an icon that is being dragged.
     */
    iconSize?: Size;
    /**
     * Optional ID of the first set to show, hiding the others.
     */
    initialSet?: string;
    /**
     * Optionally show each icon's label underneath it
     */
    showLabels?: boolean;
    /**
     * Optional callback to invoke when a new vertex has been added
     * @param v
     * @param dropTarget
     */
    onVertexAdded?: (v: Vertex, dropTarget?: DropTargetInfo) => any;
    /**
     * Mode to operate in - 'drag' or 'tap'. Defaults to 'drag' (DROP_MANAGER_MODE_DRAG).
     */
    mode?: DropManagerMode;
    /**
     * When in tap mode, allow addition of new vertices simply by clicking, instead of requiring a shape be drawn. (When this is true,
     * the drawing method also still works)
     */
    allowClickToAdd?: boolean;
    /**
     * Defaults to true: when in 'tap' mode and a new group/node has been drawn on the canvas, the surface is set back to pan mode.
     */
    autoExitDrawMode?: boolean;
}
/**
 * A palette for drag/drop that renders the contents of a shape library.
 * @group Shape Libraries
 */
export declare class ShapeLibraryPalette<T extends ObjectData> {
    _$_templateEngine: BrowserUiRecado;
    _$_dropManager: SurfaceDropManager<ObjectData>;
    _$_userDataGenerator: DataGeneratorFunction<T>;
    private onVertexAdded;
    private palette;
    /**
     * Constructor for the palette.
     * @param options Options for the palette
     */
    constructor(options: ShapeLibraryPaletteOptions<T>);
    private _setVisibleSet;
}

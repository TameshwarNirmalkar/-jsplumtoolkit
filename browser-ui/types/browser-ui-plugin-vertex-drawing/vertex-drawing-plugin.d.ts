/**
 * @public
 */
import { SurfacePlugin, SurfacePluginOptions } from "../browser-ui/plugins/surface-plugin";
import { Surface } from "../browser-ui/surface";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
import { Group, Node, ObjectData } from "../core/model/graph";
import { PointXY, Size } from "../core/util";
/**
 * The CSS class added to the lasso used by the vertex drawing plugin.
 * @group CSS Classes
 * @category Vertex drawing plugin
 */
export declare const CLASS_VERTEX_DRAWING_LASSO = "jtk-vertex-drawing-lasso";
/**
 * The CSS class added to any groups/nodes which have been lassoed and will be added to the new group being drawn
 * @group CSS Classes
 * @category Vertex drawing plugin
 */
export declare const CLASS_VERTEX_DRAWING_GROUP_CHILD_CANDIDATE = "jtk-group-candidate-child";
/**
 * Defines a function used by the vertex drawing plugin to generate an `objectType` (Group/Node) and `type` (app-specific)
 * for a vertex that is about to be drawn.
 * @group Plugins
 * @category Vertex Drawing
 */
export type VertexDrawingPluginTypeGenerator = (origin: PointXY, e: MouseEvent) => {
    objectType: typeof Node.objectType | typeof Group.objectType;
    type: string;
    data?: ObjectData;
};
/**
 * Options for the vertex drawing plugin
 * @group Plugins
 * @category Vertex Drawing
 */
export interface VertexDrawingPluginOptions extends SurfacePluginOptions {
    /**
     * The type identifier for new groups. If you have also provided a typeGenerator this will be ignored.  If you have not provided
     * a typeGenerator but you have provided a nodeType, this will be ignored.
     */
    groupType?: string;
    /**
     * The type identifier for new nodes. If you have also provided a typeGenerator this will be ignored.
     */
    nodeType?: string;
    /**
     * Defaults to false, meaning the lasso is drawn as a rectangle. If true, the lasso is drawn as a set of masks,
     * with the lasso area drawn as a "hole" in the masks.
     */
    invert?: boolean;
    /**
     * When true (which is the default) the lasso exits after a group has been drawn
     */
    autoExit?: boolean;
    /**
     * The minimum size for vertices. If your user draws a vertex smaller than this it will be discarded. Defaults to {w:50, h:50}
     */
    minSize?: Size;
    /**
     * Optional function that will be invoked when a new drag commences, and which is responsible for returning the type of
     * object to add (Node or Group), as well as that object's own type, and, optionally, an initial payload for the new object.
     */
    typeGenerator?: VertexDrawingPluginTypeGenerator;
    /**
     * Defaults to false. When true, users can click on the canvas to "draw" a new element, and that element's size will use
     * the default
     */
    allowClickToAdd?: boolean;
    /**
     * Optional default size for groups, used when `allowClickToAdd` is set to true. Defaults to {w:250, h:250}
     */
    defaultGroupSize?: Size;
    /**
     * Optional default size for nodes, used when `allowClickToAdd` is set to true. Defaults to {w:80, h:80}
     */
    defaultNodeSize?: Size;
    /**
     * A function that will be invoked at the start of a drawing operation, and can return an element to draw into the lasso.
     * This is an optional function; if you don't provide it JsPlumb will draw a basic SVG rectangle to indicate the drawing area.
     * @param p
     * @param e
     */
    vertexPreviewGenerator?: (p: PointXY, e: MouseEvent) => BrowserElement;
    /**
     * A function that is invoked during mouse drag, to be used in conjunction with `vertexPreviewGenerator`. This function gives you
     * a hook to use to make any changes to your preview element, should you need to. This is optional.
     * @param p
     * @param size
     * @param el
     */
    vertexPreviewUpdater?: (p: PointXY, size: Size, el: BrowserElement) => any;
    /**
     * Optional extra class(es) to set on the lasso used for drawing.
     */
    lassoClass?: string;
}
/**
 * A plugin that allows the user to draw vertices with the mouse, and when dragging a new group, existing groups and
 * nodes can be snagged and added to the group.
 * @group Plugins
 * @category Vertex Drawing
 */
export declare class VertexDrawingPlugin implements SurfacePlugin {
    static type: string;
    id: "vertexDrawing";
    surface: Surface;
    private lasso;
    autoExit: boolean;
    private typeGenerator;
    private groupType;
    private nodeType;
    private defaultGroupSize;
    private defaultNodeSize;
    private _allowClickToAdd;
    _parentGroupTarget: Group;
    _objectTypeToCreate: typeof Group.objectType | typeof Node.objectType;
    _typeToCreate: string;
    _newObjectPayload: ObjectData;
    /**
     * @internal
     */
    _minSize: Size;
    private vertexSelection;
    private selectedElements;
    destroy(): void;
    private _deriveTypesToCreate;
    initialise(surface: Surface, options: VertexDrawingPluginOptions): boolean;
    /**
     * Does the work of adding a vertex, node or group.
     * @param origin
     * @param size
     * @private
     */
    private _doAddVertex;
    private _generateNewObjectPayload;
    /**
     * Filters the selection so that any nodes/groups which are descendants of some other group in the selection are removed.
     * We want to retain the members of any group we add to a new group, not add those members to this new group
     * @private
     */
    private _filterVertexSelection;
    private _addNewGroup;
    private _addNewNode;
    private _resetSelectedElements;
    reset(): void;
    activated(): void;
    deactivated(): void;
}

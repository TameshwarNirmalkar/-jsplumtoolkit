/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DATA_LOAD_START = "dataLoadStart";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DATA_APPEND_START = "dataAppendStart";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DATA_LOAD_END = "dataLoadEnd";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DATA_APPEND_END = "dataAppendEnd";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DATA_UPDATED = "dataUpdated";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DESTROY = "destroy";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GRAPH_CLEAR_START = "graphClearStart";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GRAPH_CLEARED = "graphCleared";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GRAPH_CHANGED = "graphChanged";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GROUP_UPDATED = "group:updated";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_UPDATED = "node:updated";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_PORT_UPDATED = "port:updated";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_UPDATED = "edge:updated";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_PORT_RENAMED = "port:renamed";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_ADDED = "edge:added";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_ADDED = "node:added";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_REMOVED = "edge:removed";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_REMOVED = "node:removed";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_PORT_ADDED = "port:added";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_PORT_REMOVED = "port:removed";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_TARGET_CHANGED = "edge:target";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_SOURCE_CHANGED = "edge:source";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_SELECT = "select";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_DESELECT = "deselect";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_SELECTION_CLEARED = "selection:cleared";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_PATH_RESTORED = "edge:pathRestored";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_PATH_EDITED = "edge:pathEdited";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_EDGE_TYPE_CHANGED = "edge:typeChanged";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_TYPE_CHANGED = "node:typeChanged";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_PORT_TYPE_CHANGED = "port:typeChanged";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GROUP_TYPE_CHANGED = "group:typeChanged";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GROUP_MOVE_START = "group:move:start";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GROUP_MOVE = "group:move";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_GROUP_MOVE_END = "group:move:end";
/**
 * @internal
 */
export declare const EVENT_GROUP_SIZE_CHANGED = "internal:group:sizeChanged";
/**
 * @internal
 */
export declare const EVENT_GROUP_SIZE_CHANGED_REDO = "internal:group:sizeChangedRedo";
/**
 * @internal
 */
export declare const EVENT_GROUP_SIZE_CHANGED_UNDO = "internal:group:sizeChangedUndo";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_MOVE_START = "node:move:start";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_MOVE = "node:move";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_NODE_MOVE_END = "node:move:end";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_RENDERER_ADDED = "renderer:added";
/**
 * @group Events
 * @category Model Events
 */
export declare const EVENT_UNDOREDO_UPDATE = "undoredo:update";
/**
 * @internal
 */
export declare const Parameters: {
    portType: string;
    edgeType: string;
};
/**
 * @internal
 */
export declare const WIDTH = "width";
/**
 * @internal
 */
export declare const HEIGHT = "height";
/**
 * @internal
 */
export declare const LEFT = "left";
/**
 * @internal
 */
export declare const TOP = "top";
/**
 * Models a path segment travelling diagonally, ie with a delta in both X and Y, from top left toward bottom right when moving in the "positive" direction
 * @internal
 */
export declare const DIAGONAL_AXIS_LR = "dlr";
/**
 * Models a path segment travelling diagonally, ie with a delta in both X and Y, from top right toward bottom left when moving in the "positive" direction.
 * @internal
 */
export declare const DIAGONAL_AXIS_RL = "drl";
/**
 * Models no direction constraint for a path segment. Paths can travel at any angle.
 * @group Connectors
 * @category Straight
 */
export declare const PATH_CONSTRAIN_NONE = "none";
/**
 * Models Orthogonal direction constrain for a path - meaning segments can travel vertically or horizontally only.
 * @group Connectors
 * @category Straight
 */
export declare const PATH_CONSTRAIN_ORTHOGONAL = "orthogonal";
/**
 * MANHATTAN is an alias for Orthogonal
 * @group Connectors
 * @category Straight
 */
export declare const PATH_CONSTRAIN_MANHATTAN = "manhattan";
/**
 * Models Diagonal constrain for a path - meaning segments can travel vertically,
 * horizontally, or lines with a 45 degree angle.
 * @group Connectors
 * @category Straight
 */
export declare const PATH_CONSTRAIN_DIAGONAL = "diagonal";
/**
 * METRO is an alias for DIAGONAL
 * @group Connectors
 * @category Straight
 */
export declare const PATH_CONSTRAIN_METRO = "metro";
/**
 * @internal
 */
export declare const NEGATIVE = -1;
/**
 * The vertical orthogonal axis.
 * @internal
 */
export declare const ORTHOGONAL_AXIS_VERTICAL = "v";
/**
 * The horizontal orthogonal axis.
 * @internal
 */
export declare const ORTHOGONAL_AXIS_HORIZONTAL = "h";
/**
 * @internal
 */
export type OrthogonalAxis = typeof ORTHOGONAL_AXIS_HORIZONTAL | typeof ORTHOGONAL_AXIS_VERTICAL;
/**
 * Models a path segment travelling diagonally, ie with a delta in both X and Y
 * @internal
 */
export type DiagonalAxis = typeof DIAGONAL_AXIS_LR | typeof DIAGONAL_AXIS_RL;

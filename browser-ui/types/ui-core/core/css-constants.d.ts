/**
 * Assigned to the SVG element that is the parent of the path element used to draw an edge. A common setup using this class is to assign it a z-index which is lower than the z-index set for `.jtk-node` and `.jtk-group`. You can target the path element directly using `.jtk-connector path`, for instance for setting a `stroke-width` or `stroke`
 * @group CSS Classes
 * @category Edges
 */
export declare const CLASS_CONNECTOR = "jtk-connector";
/**
 * Assigned to the SVG path element used to draw an edge's outline.
 * @group CSS Classes
 * @category Edges
 */
export declare const CLASS_CONNECTOR_OUTLINE = "jtk-connector-outline";
/**
 * Assigned to node/group/port element when the vertex it represents has one or more edges attached.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_CONNECTED = "jtk-connected";
export declare const CLASS_ENDPOINT = "jtk-endpoint";
export declare const CLASS_ENDPOINT_CONNECTED = "jtk-endpoint-connected";
export declare const CLASS_ENDPOINT_FULL = "jtk-endpoint-full";
export declare const CLASS_ENDPOINT_FLOATING = "jtk-floating-endpoint";
export declare const CLASS_ENDPOINT_DROP_ALLOWED = "jtk-endpoint-drop-allowed";
export declare const CLASS_ENDPOINT_DROP_FORBIDDEN = "jtk-endpoint-drop-forbidden";
export declare const CLASS_ENDPOINT_ANCHOR_PREFIX = "jtk-endpoint-anchor";
/**
 * Assigned to a group element when the group is collapsed.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_GROUP_COLLAPSED = "jtk-group-collapsed";
/**
 * Assigned to a group element when the group is not collapsed.
 * @group CSS Classes
 * @category Nodes, groups and ports
 */
export declare const CLASS_GROUP_EXPANDED = "jtk-group-expanded";
/**
 * Assigned to all overlay elements
 * @group CSS Classes
 * @category Edges
 */
export declare const CLASS_OVERLAY = "jtk-overlay";
/**
 * Assigned to all label overlay elements
 * @group CSS Classes
 * @category Edges
 */
export declare const CLASS_LABEL_OVERLAY = "jtk-label-overlay";

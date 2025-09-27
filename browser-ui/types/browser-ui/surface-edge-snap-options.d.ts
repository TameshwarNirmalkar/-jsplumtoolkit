import { EdgeSnapType } from "../ui-core/browser-ui-renderer/endpoint-drag-handler";
/**
 * Options for edge snap.
 * @group Components
 * @category Surface
 */
export interface SurfaceEdgeSnapOptions {
    /**
     * How to snap - see docs for {@link EdgeSnapType}
     */
    type?: EdgeSnapType;
    /**
     * Threshold in pixels for snapping to targets.
     */
    threshold?: number;
    /**
     * Threshold in pixels for what determines a small vs a large target. See {@link EdgeSnapType} for discussion.
     */
    sizeThreshold?: number;
    /**
     * Whether or not snap is enabled. Required.
     */
    enabled: boolean;
    /**
     * If true, snapping will only operate on elements in the DOM that have been marked as magnets via the {@link ATTRIBUTE_JTK_MAGNET}
     * attribute. Otherwise snapping will operate on all targets.
     */
    requireMagnets?: boolean;
}

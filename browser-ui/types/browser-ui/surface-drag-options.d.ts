import { DragOptions } from "../ui-core/browser-ui-renderer/browser-jsplumb-instance";
import { PointXY, Size } from "../core/util";
/**
 * Options for element drag in a Surface.
 * @group Components
 * @category Surface
 */
export interface SurfaceDragOptions extends Omit<DragOptions, "grid"> {
    /**
     * Optional CSS3 selector identifying parts of nodes/groups that should not cause a drag to start.
     */
    filter?: string;
    /**
     * Optional function to use to constrain element dragging.
     * @param desiredLoc
     * @param dragEl
     * @param constrainRect
     * @param size
     */
    constrainFunction?: (desiredLoc: PointXY, dragEl: HTMLElement, constrainRect: Size, size: Size, currentLoc: PointXY) => PointXY;
    /**
     * Defaults to true, meaning that when element dragging is occurring a class is added to the document body
     * and also to the surface container.
     */
    addHelperClasses?: boolean;
    /**
     * Defaults to true, meaning the canvas will pan
     * automatically to track elements that have been dragged out of the visible area.
     */
    autoPan?: boolean;
    /**
     * When auto-panning, this is the speed (in milliseconds) at which the canvas repositions itself. Defaults to
     * 15ms.
     */
    autoPanRepeat?: number;
    /**
     * When auto-panning, this is the number of pixels that the canvas repositions itself on each tick. Defaults to
     * 5.
     */
    autoPanDelta?: number;
}

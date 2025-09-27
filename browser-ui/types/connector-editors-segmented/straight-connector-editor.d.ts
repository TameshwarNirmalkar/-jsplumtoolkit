import { ConnectorEditorOptions, EditorBase } from "../connector-editors/editor-base";
import { InternalStraightConnectorGeometry, StraightConnectorSegment, StraightConnector } from "../ui-core/connector-segmented/segmented-connector";
import { Surface } from "../browser-ui/surface";
import { Connection } from "../ui-core/core/connector/connection-impl";
import { PointXY } from "../core/util";
/**
 * CSS class added to all segment handles created by the segmented editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_STRAIGHT_HANDLE = "jtk-straight-handle";
/**
 * CSS class added to a drag handle by the straight connector editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_STRAIGHT_DRAG_HANDLE = "jtk-straight-segment-drag";
/**
 * CSS class added to a segment split handle by the straight connector editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_STRAIGHT_SPLIT_HANDLE = "jtk-straight-segment-split";
/**
 * CSS class added to a delete handle by the straight connector editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_STRAIGHT_DELETE_HANDLE = "jtk-straight-segment-delete";
/**
 * CSS class added to an edge guideline by the straight connector editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_EDGE_GUIDELINE = "jtk-edge-guideline";
/** @internal */
export interface StraightEditorActivationParams {
}
/** @internal */
export interface StraightEditorOptions extends ConnectorEditorOptions {
}
type StraightEditorInfo = {
    focus: StraightConnectorSegment;
    previous: StraightConnectorSegment;
    index: number;
    dragHandle: HTMLElement;
    splitButton: HTMLElement;
    deleteButton: HTMLElement;
    originalLocation: PointXY;
    midPoint: PointXY;
};
/** @internal */
export declare class StraightConnectorEditor extends EditorBase<StraightConnector> {
    static type: string;
    geometry: InternalStraightConnectorGeometry;
    segments: Array<StraightConnectorSegment>;
    segmentHandles: Array<StraightEditorInfo>;
    guideLine: SVGElement;
    splitListener: Function;
    deleteListener: Function;
    constructor(surface: Surface, params: StraightEditorOptions);
    _activate(conn: Connection<any>, params?: any): void;
    _clearHandles(excludeIndex?: number): void;
    _elementDragged(p: any): void;
    _elementDragging(p: any): void;
    _repaint(args?: any): void;
    private _maybeDrawGuideline;
    _update(args?: {
        segmentInfo?: StraightEditorInfo;
    }): void;
    deactivate(e?: Event): void;
}
export {};

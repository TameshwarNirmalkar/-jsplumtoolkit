import { ConnectorEditorOptions, EditorBase } from "../connector-editors/editor-base";
import { BezierConnectorBase, BezierConnectorGeometry } from "../ui-core/connector-bezier/abstract-bezier-connector";
import { Surface } from "../browser-ui/surface";
import { Connection } from "../ui-core/core/connector/connection-impl";
import { PointXY, Size } from "../core/util";
/**
 * CSS class added to all handles used by the bezier edge editor.
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_BEZIER_HANDLE = "jtk-bezier-handle";
/**
 * CSS class assigned to a control point handle in the bezier edge editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_BEZIER_HANDLE_CONTROL_POINT = "jtk-bezier-handle-control-point";
/**
 * CSS class assigned to the first control point handle in the bezier edge editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_BEZIER_HANDLE_CONTROL_POINT_1 = "jtk-bezier-handle-control-point-1";
/**
 * CSS class assigned to the second control point handle in the bezier edge editor
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_BEZIER_HANDLE_CONTROL_POINT_2 = "jtk-bezier-handle-control-point-2";
/**
 * @internal
 */
export declare const CLASS_BEZIER_SECONDARY_HANDLE = "jtk-bezier-handle-secondary";
/**
 * @internal
 */
export declare const CLASS_BEZIER_SECONDARY_SOURCE_HANDLE = "jtk-bezier-handle-secondary-source";
/**
 * @internal
 */
export declare const CLASS_BEZIER_SECONDARY_TARGET_HANDLE = "jtk-bezier-handle-secondary-target";
/**
 * CSS class assigned to the guidelines linking the anchor points with the control point markers in the bezier edge editor.
 * @group CSS Classes
 * @category Edge Editors
 */
export declare const CLASS_BEZIER_GUIDELINE = "jtk-bezier-guideline";
/** @internal */
export declare const DUAL = "dual";
/** @internal */
export declare const SINGLE = "single";
/** @internal */
export type BezierEditorMode = typeof DUAL | typeof SINGLE;
/** @internal */
export interface BezierEditorOptions extends ConnectorEditorOptions {
}
/** @internal */
export declare class BezierEditor extends EditorBase<BezierConnectorBase> {
    static type: string;
    private mode;
    private center;
    private cp;
    private cp1;
    private cp2;
    private originalCp1;
    private originalCp2;
    private origin;
    private flipY;
    private sp;
    private tp;
    /** @internal */
    sourceMidpoints: Array<any>;
    /** @internal */
    targetMidpoints: Array<any>;
    /** @internal */
    sourceFace: any;
    /** @internal */
    targetFace: any;
    /** @internal */
    sourceCenter: PointXY;
    /** @internal */
    targetCenter: PointXY;
    /** @internal */
    sourceEdgeSupported: any;
    /** @internal */
    targetEdgeSupported: any;
    /** @internal */
    noEdits: boolean;
    /** @internal */
    nodeQuadrant: any;
    /** @internal */
    h1: any;
    /** @internal */
    h2: any;
    /** @internal */
    h3: any;
    /** @internal */
    h4: any;
    /** @internal */
    l1: any;
    /** @internal */
    l2: any;
    /** @internal */
    lockHandles: boolean;
    /** @internal */
    h1Size: Size;
    /** @internal */
    h2Size: Size;
    /** @internal */
    h3Size: Size;
    /** @internal */
    h4Size: Size;
    /** @internal */
    geometry: BezierConnectorGeometry;
    /** @internal */
    constructor(surface: Surface, params: BezierEditorOptions);
    private getPosition;
    private getSize;
    private _updateOrigin;
    private _updateConnectorInfo;
    private _updateQuadrants;
    private _updateHandlePositions;
    private _setGeometry;
    private _updateGuidelines;
    private _makeGuideline;
    private _updateGuideline;
    /** @internal */
    _activate(conn: Connection<any>, params?: {
        mode?: BezierEditorMode;
        guidelines?: boolean;
    }): void;
    /** @internal */
    _elementDragged(p: any): void;
    /** @internal */
    _elementDragging(p: any): void;
    /** @internal */
    _clearHandles(): void;
    /** @internal */
    _repaint(args?: any): void;
    /** @internal */
    _update(): void;
    /** @internal */
    exportGeometry(): BezierConnectorGeometry;
}
/** @internal */
export declare class StateMachineEditor extends BezierEditor {
    /** @internal */
    static type: string;
    /** @internal */
    constructor(surface: Surface, params: any);
}

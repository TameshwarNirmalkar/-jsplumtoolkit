import { Connection } from '../connector/connection-impl';
import { Endpoint } from '../endpoint/endpoint';
import { AnchorComputeParams, AnchorPlacement, AnchorSpec, Face, LightweightAnchor, LightweightContinuousAnchor, Orientation } from "../factory/definitions";
import { PointXY } from "../../../core/util";
/**
 * @internal
 */
export declare function EmptyRedrawResult(): RedrawResult;
export interface RedrawResult {
    c: Set<Connection<any>>;
    e: Set<Endpoint<any>>;
}
export interface Router<T extends {
    E: unknown;
}, A> {
    reset(): void;
    redraw(elementId: string, timestamp?: string, offsetToUI?: PointXY): RedrawResult;
    computePath(connection: Connection<T["E"]>, timestamp: string): void;
    computeAnchorLocation(anchor: A, params: AnchorComputeParams): AnchorPlacement;
    getEndpointLocation(endpoint: Endpoint<any>, params: AnchorComputeParams): AnchorPlacement;
    getAnchorOrientation(anchor: A, endpoint?: Endpoint<T["E"]>): Orientation;
    getEndpointOrientation(endpoint: Endpoint<T["E"]>): Orientation;
    setAnchorOrientation(anchor: A, orientation: Orientation): void;
    setAnchor(endpoint: Endpoint<T["E"]>, anchor: A): void;
    prepareAnchor(params: AnchorSpec | Array<AnchorSpec>): A;
    setConnectionAnchors(conn: Connection<T["E"]>, anchors: [A, A]): void;
    isDynamicAnchor(ep: Endpoint<T["E"]>): boolean;
    isFloating(ep: Endpoint<T["E"]>): boolean;
    _setCurrentLocation(anchor: LightweightAnchor, idx: number, connection?: Connection<any>): void;
    _setCurrentContinuousAnchorFace(a: LightweightContinuousAnchor, face: Face, connection: Connection<any>, anchorIndex: number, overrideLock?: boolean): void;
    lock(a: A): void;
    unlock(a: A): void;
    selectAnchorLocation(a: A, coords: {
        x: number;
        y: number;
    }): boolean;
}

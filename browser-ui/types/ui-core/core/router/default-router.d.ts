import { Connection } from "../connector/connection-impl";
import { JsPlumbInstance } from "../core";
import { BaseRouter, BaseRouterOptions } from "./base-router";
import { Connector } from "../../common/connector";
import { ConnectorComputeParams } from "../connector/abstract-connector";
import { AnchorPlacement } from "../factory/definitions";
/**
 * @internal
 */
export interface DefaultRouterOptions extends BaseRouterOptions {
}
/**
 * Adjust the given anchor placement for the specified gap amount.
 * @internal
 * @param pos
 * @param gap
 */
export declare function _adjustForGap(pos: AnchorPlacement, gap: number): {
    curX: number;
    curY: number;
    ox: import("../factory/definitions").AnchorOrientationHint;
    oy: import("../factory/definitions").AnchorOrientationHint;
    x: number;
    y: number;
};
/**
 * @internal
 */
export declare class DefaultRouter<T extends {
    E: unknown;
}> extends BaseRouter<T> {
    instance: JsPlumbInstance;
    static type: string;
    protected _timestamp: string;
    constructor(instance: JsPlumbInstance, options?: DefaultRouterOptions);
    _doComputePath(connection: Connection<T["E"]>, c: Connector, params: ConnectorComputeParams, timestamp: string, sourceMoved: boolean, targetMoved: boolean): void;
    private _doComputePathDefault;
    private _doComputePathAStar;
}

import { Extents } from "../util/util";
import { BrowserJsPlumbInstance } from "./browser-jsplumb-instance";
import { PaintStyle } from "../common/paint-style";
import { Connection } from "../core/connector/connection-impl";
export declare function paintSvgConnector(instance: BrowserJsPlumbInstance, connection: Connection<any>, paintStyle: PaintStyle, extents?: Extents): void;
export declare function getConnectorElement(instance: BrowserJsPlumbInstance, connection: Connection<any>): SVGElement;

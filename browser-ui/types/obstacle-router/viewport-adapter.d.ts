import { ObstacleDetectorSource } from "./obstacle-detector";
import { Surface } from "../browser-ui/surface";
import { Extents } from "../ui-core/util/util";
import { PointXY, Size } from "../core/util";
export declare class ObstacleDetectorViewportAdapter implements ObstacleDetectorSource {
    private s;
    constructor(s: Surface);
    getPosition(id: string): PointXY;
    getSize(id: string): Size;
    getPositions(): Record<string, PointXY>;
    getBounds(): Extents;
}

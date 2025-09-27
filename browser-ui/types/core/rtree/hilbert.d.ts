import { RectangleXY } from "../util";
export declare const HilbertCurves: {
    sortRect: <T extends RectangleXY>(listOfRectangles: T[]) => T[];
    toHilbertCoordinates: (maxCoordinate: number, x: number, y: number) => number;
    hilbertInterleaveBits: (odd: number, even: number) => number;
};

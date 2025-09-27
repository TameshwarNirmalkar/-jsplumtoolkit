import { Surface } from "../browser-ui/surface";
export type Units = string;
export type PageSize = string;
export type PageDimensions = [number, number];
export type PageBounds = [number, number];
export type Margins = [number, number, number, number];
export declare class PrintHandler {
    surface: Surface;
    id: string;
    constructor(surface: Surface, id?: string);
    scaleToBounds(wh: PageBounds, margins?: Margins): number;
    scaleToPageDimensions(dimensions: PageDimensions, margins?: Margins, units?: Units): number;
    scaleToPageSize(size: PageSize, margins?: Margins, units?: Units): PageDimensions;
    scaleToFullPage(margins?: Margins, units?: Units): PageDimensions;
    isReadyToPrint(): boolean;
}

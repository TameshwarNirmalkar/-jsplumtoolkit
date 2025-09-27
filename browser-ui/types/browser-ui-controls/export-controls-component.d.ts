import { Surface } from "../browser-ui/surface";
import { Recado } from "../templates-2/core";
import { ImageExportUIOptions, SvgExportUIOptions } from "../browser-ui-shape-library/svg-exporter";
import { ShapeLibraryImpl } from "../browser-ui-shape-library/shape-library";
import { PointXY } from "../core/util";
/** @internal */
export declare const TYPE_SVG = "svg";
/** @internal */
export declare const TYPE_PNG = "png";
/** @internal */
export declare const TYPE_JPG = "jpg";
/**
 * Options for the ExportControlsComponent
 * @group Components
 * @category Export Controls
 */
export interface ExportControlsComponentOptions {
    /**
     * Whether or not to show a label in front of the buttons. Defaults to true.
     */
    showLabel?: boolean;
    /**
     * What to show in the label, if visible. Defaults to "Export:".
     */
    label?: string;
    /**
     * Optional margins to apply to both SVG and image exports. Will not override any margins specified in svgOptions or imageOptions.
     */
    margins?: PointXY;
    /**
     * Options for SVG exports.
     */
    svgOptions?: SvgExportUIOptions;
    /**
     * Options for image exports.
     */
    imageOptions?: ImageExportUIOptions;
    /**
     * Defaults to true.
     */
    allowSvgExport?: boolean;
    /**
     * Defaults to true.
     */
    allowPngExport?: boolean;
    /**
     * Defaults to true.
     */
    allowJpgExport?: boolean;
    /**
     * It should not be necessary to supply this as we get it from the Surface. We've moved it to an option and deprecated it.
     * @deprecated
     */
    shapeLibrary?: ShapeLibraryImpl<any>;
}
/**
 * Simple component that was created for our demonstrations, to provide some buttons a user can
 * click on to export a canvas as SVG/PNG/JPG. We decided to include it in JsPlumb since it may be of
 * some use to others.
 * @group Components
 * @category Export Controls
 */
export declare class ExportControlsComponent {
    templateRenderer: Recado;
    rootElement: HTMLElement;
    constructor(container: HTMLElement, surface: Surface, options?: ExportControlsComponentOptions);
}

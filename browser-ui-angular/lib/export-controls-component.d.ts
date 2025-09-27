import { ChangeDetectorRef, ElementRef, OnInit } from "@angular/core";
import { ImageExportUIOptions, PointXY, Surface, SvgExportUIOptions } from "@jsplumbtoolkit/browser-ui";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import * as i0 from "@angular/core";
/**
 * A component that provides buttons for exporting a canvas rendered with a shape library to SVG, PNG or JPG.
 * @group Components
 */
export declare class ExportControlsComponent implements OnInit {
    private el;
    private $jsplumb;
    private cdr;
    surfaceId?: string;
    /**
     * Whether or not to show a label in front of the buttons. Defaults to true.
     */
    showLabel: boolean;
    /**
     * What to show in the label, if visible. Defaults to "Export:".
     */
    label: string;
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
    surface: Surface;
    constructor(el: ElementRef, $jsplumb: jsPlumbService, cdr: ChangeDetectorRef);
    ngOnInit(): void;
    exportSVG(): void;
    exportPNG(): void;
    exportJPG(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ExportControlsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ExportControlsComponent, "jsplumb-export-controls", never, { "surfaceId": { "alias": "surfaceId"; "required": false; }; "showLabel": { "alias": "showLabel"; "required": false; }; "label": { "alias": "label"; "required": false; }; "margins": { "alias": "margins"; "required": false; }; "svgOptions": { "alias": "svgOptions"; "required": false; }; "imageOptions": { "alias": "imageOptions"; "required": false; }; "allowSvgExport": { "alias": "allowSvgExport"; "required": false; }; "allowPngExport": { "alias": "allowPngExport"; "required": false; }; "allowJpgExport": { "alias": "allowJpgExport"; "required": false; }; }, {}, never, never, false, never>;
}

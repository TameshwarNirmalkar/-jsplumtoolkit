import { Component, Input } from "@angular/core";
import { CLASS_CONTROLS, CLASS_EXPORT_CONTROLS } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
import * as i2 from "@angular/common";
/**
 * A component that provides buttons for exporting a canvas rendered with a shape library to SVG, PNG or JPG.
 * @group Components
 */
export class ExportControlsComponent {
    constructor(el, $jsplumb, cdr) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.cdr = cdr;
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * Whether or not to show a label in front of the buttons. Defaults to true.
         */
        this.showLabel = true;
        /**
         * What to show in the label, if visible. Defaults to "Export:".
         */
        this.label = "Export:";
        /**
         * Defaults to true.
         */
        this.allowSvgExport = true;
        /**
         * Defaults to true.
         */
        this.allowPngExport = true;
        /**
         * Defaults to true.
         */
        this.allowJpgExport = true;
    }
    ngOnInit() {
        this.$jsplumb.getSurface(this.surfaceId, (s) => {
            this.surface = s;
        });
    }
    exportSVG() {
        this.$jsplumb.showSvgExportUI(Object.assign(this.svgOptions || {}, {
            surface: this.surface
        }));
    }
    exportPNG() {
        this.$jsplumb.showImageExportUI(Object.assign(this.imageOptions || {}, {
            surface: this.surface
        }));
    }
    exportJPG() {
        this.$jsplumb.showImageExportUI(Object.assign(this.imageOptions || {}, {
            surface: this.surface,
            type: "image/jpeg"
        }));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ExportControlsComponent, deps: [{ token: i0.ElementRef }, { token: i1.jsPlumbService }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ExportControlsComponent, selector: "jsplumb-export-controls", inputs: { surfaceId: "surfaceId", showLabel: "showLabel", label: "label", margins: "margins", svgOptions: "svgOptions", imageOptions: "imageOptions", allowSvgExport: "allowSvgExport", allowPngExport: "allowPngExport", allowJpgExport: "allowJpgExport" }, ngImport: i0, template: "<div class=\"jtk-controls jtk-export-controls\">\n        <span *ngIf=\"showLabel\">{{label}}</span>\n        <i *ngIf=\"allowSvgExport\"><a href=\"#\" id=\"exportSvg\" (click)=\"exportSVG()\">SVG</a></i>\n        <i *ngIf=\"allowPngExport\"><a href=\"#\" id=\"exportPng\" (click)=\"exportPNG()\">PNG</a></i>\n        <i *ngIf=\"allowJpgExport\"><a href=\"#\" id=\"exportJpg\" (click) =\"exportJPG()\">JPG</a></i>\n    </div>", isInline: true, dependencies: [{ kind: "directive", type: i2.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ExportControlsComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-export-controls',
                    template: `<div class="${CLASS_CONTROLS} ${CLASS_EXPORT_CONTROLS}">
        <span *ngIf="showLabel">{{label}}</span>
        <i *ngIf="allowSvgExport"><a href="#" id="exportSvg" (click)="exportSVG()">SVG</a></i>
        <i *ngIf="allowPngExport"><a href="#" id="exportPng" (click)="exportPNG()">PNG</a></i>
        <i *ngIf="allowJpgExport"><a href="#" id="exportJpg" (click) ="exportJPG()">JPG</a></i>
    </div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: i1.jsPlumbService }, { type: i0.ChangeDetectorRef }]; }, propDecorators: { surfaceId: [{
                type: Input
            }], showLabel: [{
                type: Input
            }], label: [{
                type: Input
            }], margins: [{
                type: Input
            }], svgOptions: [{
                type: Input
            }], imageOptions: [{
                type: Input
            }], allowSvgExport: [{
                type: Input
            }], allowPngExport: [{
                type: Input
            }], allowJpgExport: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXhwb3J0LWNvbnRyb2xzLWNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2V4cG9ydC1jb250cm9scy1jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFvQixTQUFTLEVBQWMsS0FBSyxFQUFTLE1BQU0sZUFBZSxDQUFBO0FBQ3JGLE9BQU8sRUFDTCxjQUFjLEVBQ2QscUJBQXFCLEVBR3RCLE1BQU0sNEJBQTRCLENBQUE7QUFFbkMsT0FBTyxFQUFDLDBCQUEwQixFQUFDLE1BQU0sVUFBVSxDQUFBOzs7O0FBRW5EOzs7R0FHRztBQVVILE1BQU0sT0FBTyx1QkFBdUI7SUF3Q2xDLFlBQW9CLEVBQWMsRUFBVSxRQUF3QixFQUFVLEdBQXFCO1FBQS9FLE9BQUUsR0FBRixFQUFFLENBQVk7UUFBVSxhQUFRLEdBQVIsUUFBUSxDQUFnQjtRQUFVLFFBQUcsR0FBSCxHQUFHLENBQWtCO1FBdEMxRixjQUFTLEdBQVksMEJBQTBCLENBQUE7UUFFeEQ7O1dBRUc7UUFDTSxjQUFTLEdBQVcsSUFBSSxDQUFBO1FBQ2pDOztXQUVHO1FBQ00sVUFBSyxHQUFHLFNBQVMsQ0FBQTtRQWMxQjs7V0FFRztRQUNNLG1CQUFjLEdBQVksSUFBSSxDQUFBO1FBQ3ZDOztXQUVHO1FBQ00sbUJBQWMsR0FBWSxJQUFJLENBQUE7UUFDdkM7O1dBRUc7UUFDTSxtQkFBYyxHQUFZLElBQUksQ0FBQTtJQUlnRSxDQUFDO0lBRXhHLFFBQVE7UUFDTixJQUFJLENBQUMsUUFBUSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBVSxFQUFFLEVBQUU7WUFDdEQsSUFBSSxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUE7UUFDbEIsQ0FBQyxDQUFDLENBQUE7SUFDSixDQUFDO0lBRUQsU0FBUztRQUNQLElBQUksQ0FBQyxRQUFRLENBQUMsZUFBZSxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFVBQVUsSUFBSSxFQUFFLEVBQUU7WUFDakUsT0FBTyxFQUFFLElBQUksQ0FBQyxPQUFPO1NBQ3RCLENBQUMsQ0FBQyxDQUFDO0lBQ04sQ0FBQztJQUVELFNBQVM7UUFDUCxJQUFJLENBQUMsUUFBUSxDQUFDLGlCQUFpQixDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFlBQVksSUFBSSxFQUFFLEVBQUU7WUFDckUsT0FBTyxFQUFDLElBQUksQ0FBQyxPQUFPO1NBQ3JCLENBQUMsQ0FBQyxDQUFBO0lBQ0wsQ0FBQztJQUVELFNBQVM7UUFDUCxJQUFJLENBQUMsUUFBUSxDQUFDLGlCQUFpQixDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFlBQVksSUFBSSxFQUFFLEVBQUU7WUFDckUsT0FBTyxFQUFDLElBQUksQ0FBQyxPQUFPO1lBQ3BCLElBQUksRUFBQyxZQUFZO1NBQ2xCLENBQUMsQ0FBQyxDQUFBO0lBQ0wsQ0FBQzsrR0FqRVUsdUJBQXVCO21HQUF2Qix1QkFBdUI7OzRGQUF2Qix1QkFBdUI7a0JBVG5DLFNBQVM7bUJBQUM7b0JBQ1QsUUFBUSxFQUFDLHlCQUF5QjtvQkFDbEMsUUFBUSxFQUFDLGVBQWUsY0FBYyxJQUFJLHFCQUFxQjs7Ozs7V0FLdEQ7aUJBQ1Y7OEpBR1UsU0FBUztzQkFBakIsS0FBSztnQkFLRyxTQUFTO3NCQUFqQixLQUFLO2dCQUlHLEtBQUs7c0JBQWIsS0FBSztnQkFLRyxPQUFPO3NCQUFmLEtBQUs7Z0JBSUcsVUFBVTtzQkFBbEIsS0FBSztnQkFJRyxZQUFZO3NCQUFwQixLQUFLO2dCQUlHLGNBQWM7c0JBQXRCLEtBQUs7Z0JBSUcsY0FBYztzQkFBdEIsS0FBSztnQkFJRyxjQUFjO3NCQUF0QixLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtDaGFuZ2VEZXRlY3RvclJlZiwgQ29tcG9uZW50LCBFbGVtZW50UmVmLCBJbnB1dCwgT25Jbml0fSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge1xuICBDTEFTU19DT05UUk9MUyxcbiAgQ0xBU1NfRVhQT1JUX0NPTlRST0xTLFxuICBJbWFnZUV4cG9ydFVJT3B0aW9ucywgUG9pbnRYWSwgU3VyZmFjZSxcbiAgU3ZnRXhwb3J0VUlPcHRpb25zXG59IGZyb20gXCJAanNwbHVtYnRvb2xraXQvYnJvd3Nlci11aVwiXG5pbXBvcnQge2pzUGx1bWJTZXJ2aWNlfSBmcm9tIFwiLi9qc3BsdW1idG9vbGtpdC1zZXJ2aWNlXCJcbmltcG9ydCB7REVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSUR9IGZyb20gXCIuL2NvbW1vblwiXG5cbi8qKlxuICogQSBjb21wb25lbnQgdGhhdCBwcm92aWRlcyBidXR0b25zIGZvciBleHBvcnRpbmcgYSBjYW52YXMgcmVuZGVyZWQgd2l0aCBhIHNoYXBlIGxpYnJhcnkgdG8gU1ZHLCBQTkcgb3IgSlBHLlxuICogQGdyb3VwIENvbXBvbmVudHNcbiAqL1xuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOidqc3BsdW1iLWV4cG9ydC1jb250cm9scycsXG4gIHRlbXBsYXRlOmA8ZGl2IGNsYXNzPVwiJHtDTEFTU19DT05UUk9MU30gJHtDTEFTU19FWFBPUlRfQ09OVFJPTFN9XCI+XG4gICAgICAgIDxzcGFuICpuZ0lmPVwic2hvd0xhYmVsXCI+e3tsYWJlbH19PC9zcGFuPlxuICAgICAgICA8aSAqbmdJZj1cImFsbG93U3ZnRXhwb3J0XCI+PGEgaHJlZj1cIiNcIiBpZD1cImV4cG9ydFN2Z1wiIChjbGljayk9XCJleHBvcnRTVkcoKVwiPlNWRzwvYT48L2k+XG4gICAgICAgIDxpICpuZ0lmPVwiYWxsb3dQbmdFeHBvcnRcIj48YSBocmVmPVwiI1wiIGlkPVwiZXhwb3J0UG5nXCIgKGNsaWNrKT1cImV4cG9ydFBORygpXCI+UE5HPC9hPjwvaT5cbiAgICAgICAgPGkgKm5nSWY9XCJhbGxvd0pwZ0V4cG9ydFwiPjxhIGhyZWY9XCIjXCIgaWQ9XCJleHBvcnRKcGdcIiAoY2xpY2spID1cImV4cG9ydEpQRygpXCI+SlBHPC9hPjwvaT5cbiAgICA8L2Rpdj5gXG59KVxuZXhwb3J0IGNsYXNzIEV4cG9ydENvbnRyb2xzQ29tcG9uZW50IGltcGxlbWVudHMgT25Jbml0IHtcblxuICBASW5wdXQoKSBzdXJmYWNlSWQ/OiBzdHJpbmcgPSBERUZBVUxUX0FOR1VMQVJfU1VSRkFDRV9JRFxuXG4gIC8qKlxuICAgKiBXaGV0aGVyIG9yIG5vdCB0byBzaG93IGEgbGFiZWwgaW4gZnJvbnQgb2YgdGhlIGJ1dHRvbnMuIERlZmF1bHRzIHRvIHRydWUuXG4gICAqL1xuICBASW5wdXQoKSBzaG93TGFiZWw6Ym9vbGVhbiA9IHRydWVcbiAgLyoqXG4gICAqIFdoYXQgdG8gc2hvdyBpbiB0aGUgbGFiZWwsIGlmIHZpc2libGUuIERlZmF1bHRzIHRvIFwiRXhwb3J0OlwiLlxuICAgKi9cbiAgQElucHV0KCkgbGFiZWwgPSBcIkV4cG9ydDpcIlxuXG4gIC8qKlxuICAgKiBPcHRpb25hbCBtYXJnaW5zIHRvIGFwcGx5IHRvIGJvdGggU1ZHIGFuZCBpbWFnZSBleHBvcnRzLiBXaWxsIG5vdCBvdmVycmlkZSBhbnkgbWFyZ2lucyBzcGVjaWZpZWQgaW4gc3ZnT3B0aW9ucyBvciBpbWFnZU9wdGlvbnMuXG4gICAqL1xuICBASW5wdXQoKSBtYXJnaW5zPzpQb2ludFhZXG4gIC8qKlxuICAgKiBPcHRpb25zIGZvciBTVkcgZXhwb3J0cy5cbiAgICovXG4gIEBJbnB1dCgpIHN2Z09wdGlvbnM/OlN2Z0V4cG9ydFVJT3B0aW9uc1xuICAvKipcbiAgICogT3B0aW9ucyBmb3IgaW1hZ2UgZXhwb3J0cy5cbiAgICovXG4gIEBJbnB1dCgpIGltYWdlT3B0aW9ucz86SW1hZ2VFeHBvcnRVSU9wdGlvbnNcbiAgLyoqXG4gICAqIERlZmF1bHRzIHRvIHRydWUuXG4gICAqL1xuICBASW5wdXQoKSBhbGxvd1N2Z0V4cG9ydD86Ym9vbGVhbiA9IHRydWVcbiAgLyoqXG4gICAqIERlZmF1bHRzIHRvIHRydWUuXG4gICAqL1xuICBASW5wdXQoKSBhbGxvd1BuZ0V4cG9ydD86Ym9vbGVhbiA9IHRydWVcbiAgLyoqXG4gICAqIERlZmF1bHRzIHRvIHRydWUuXG4gICAqL1xuICBASW5wdXQoKSBhbGxvd0pwZ0V4cG9ydD86Ym9vbGVhbiA9IHRydWVcblxuICBzdXJmYWNlOiBTdXJmYWNlXG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBlbDogRWxlbWVudFJlZiwgcHJpdmF0ZSAkanNwbHVtYjoganNQbHVtYlNlcnZpY2UsIHByaXZhdGUgY2RyOkNoYW5nZURldGVjdG9yUmVmKSB7IH1cblxuICBuZ09uSW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLiRqc3BsdW1iLmdldFN1cmZhY2UodGhpcy5zdXJmYWNlSWQsIChzOiBTdXJmYWNlKSA9PiB7XG4gICAgICB0aGlzLnN1cmZhY2UgPSBzXG4gICAgfSlcbiAgfVxuXG4gIGV4cG9ydFNWRygpIHtcbiAgICB0aGlzLiRqc3BsdW1iLnNob3dTdmdFeHBvcnRVSShPYmplY3QuYXNzaWduKHRoaXMuc3ZnT3B0aW9ucyB8fCB7fSwge1xuICAgICAgc3VyZmFjZTogdGhpcy5zdXJmYWNlXG4gICAgfSkpO1xuICB9XG5cbiAgZXhwb3J0UE5HKCkge1xuICAgIHRoaXMuJGpzcGx1bWIuc2hvd0ltYWdlRXhwb3J0VUkoT2JqZWN0LmFzc2lnbih0aGlzLmltYWdlT3B0aW9ucyB8fCB7fSwge1xuICAgICAgc3VyZmFjZTp0aGlzLnN1cmZhY2VcbiAgICB9KSlcbiAgfVxuXG4gIGV4cG9ydEpQRygpIHtcbiAgICB0aGlzLiRqc3BsdW1iLnNob3dJbWFnZUV4cG9ydFVJKE9iamVjdC5hc3NpZ24odGhpcy5pbWFnZU9wdGlvbnMgfHwge30sIHtcbiAgICAgIHN1cmZhY2U6dGhpcy5zdXJmYWNlLFxuICAgICAgdHlwZTpcImltYWdlL2pwZWdcIlxuICAgIH0pKVxuICB9XG59XG4iXX0=
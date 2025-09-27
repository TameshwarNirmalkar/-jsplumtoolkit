import { Component, Input } from "@angular/core";
import { ShapeLibraryPalette, ShapeLibraryDefaults, log } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID, DEFAULT_SHAPE_LIBRARY_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * Provides a palette that renders a shape library, from which new vertices can be dragged onto a surface.
 * @group Components
 */
export class ShapeLibraryPaletteComponent {
    constructor($jsplumb, el) {
        this.$jsplumb = $jsplumb;
        this.el = el;
        /**
         * The ID of the shape library to render. If not specified, a default will be used, which suffices for applications that
         * are only using one shape library.
         */
        this.shapeLibraryId = DEFAULT_SHAPE_LIBRARY_ID;
        /**
         * The ID of the surface to attach to. Only required if you have more than one surface in your ui.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * Optional size to use for dragged elements.
         */
        this.dragSize = { w: 150, h: 100 };
        /**
         * Optional size to use for icons.
         */
        this.iconSize = { w: 150, h: 100 };
        /**
         * Optional fill color to use for dragged elements. This should be in RGB format, _not_ a color like 'white' or 'cyan' etc.
         */
        this.fill = ShapeLibraryDefaults.FILL;
        /**
         * Optional color to use for outline of dragged elements. Should be in RGB format.
         */
        this.outline = ShapeLibraryDefaults.STROKE;
        /**
         * Message to use for the 'show all' option in the shape set drop down when there is more than one set of shapes.
         * Defaults to `Show all`.
         */
        this.showAllMessage = "Show all";
        /**
         * When true (which is the default), a newly dropped vertex will be set as the underlying Toolkit's selection.
         */
        this.selectAfterDrop = true;
        /**
         * Stroke width to use in shapes on the canvas. Defaults to 2.
         */
        this.canvasStrokeWidth = 2;
        /**
         * Stroke width to use in shapes in the palette. Defaults to 1.
         */
        this.paletteStrokeWidth = 1;
        /**
         * Optional function you can use to set some initial data for an element being dragged. Note that you cannot
         * override the object's `type` with this function.
         */
        this.dataGenerator = undefined;
    }
    ngAfterViewInit() {
        this.shapeLibrary = this.$jsplumb.retrieveShapeLibrary(this.shapeLibraryId);
        if (this.shapeLibrary == null) {
            log(`Cannot retrieve shape library with id ${this.shapeLibraryId}. Palette cannot render`);
        }
        else {
            this.$jsplumb.getSurface(this.surfaceId, (surface) => {
                new ShapeLibraryPalette({
                    container: this.el.nativeElement,
                    surface,
                    initialSet: this.initialSet,
                    dragSize: this.dragSize,
                    iconSize: this.iconSize,
                    fill: this.fill,
                    outline: this.outline,
                    showAllMessage: this.showAllMessage,
                    shapeLibrary: this.shapeLibrary,
                    selectAfterDrop: this.selectAfterDrop,
                    canvasStrokeWidth: this.canvasStrokeWidth,
                    paletteStrokeWidth: this.paletteStrokeWidth,
                    dataGenerator: this.dataGenerator,
                    onVertexAdded: this.onVertexAdded
                });
            });
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryPaletteComponent, deps: [{ token: i1.jsPlumbService }, { token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ShapeLibraryPaletteComponent, selector: "jtk-shape-palette", inputs: { shapeLibraryId: "shapeLibraryId", surfaceId: "surfaceId", initialSet: "initialSet", dragSize: "dragSize", iconSize: "iconSize", fill: "fill", outline: "outline", showAllMessage: "showAllMessage", selectAfterDrop: "selectAfterDrop", canvasStrokeWidth: "canvasStrokeWidth", paletteStrokeWidth: "paletteStrokeWidth", dataGenerator: "dataGenerator", onVertexAdded: "onVertexAdded" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryPaletteComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div></div>`,
                    selector: `jtk-shape-palette`
                }]
        }], ctorParameters: function () { return [{ type: i1.jsPlumbService }, { type: i0.ElementRef }]; }, propDecorators: { shapeLibraryId: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], initialSet: [{
                type: Input
            }], dragSize: [{
                type: Input
            }], iconSize: [{
                type: Input
            }], fill: [{
                type: Input
            }], outline: [{
                type: Input
            }], showAllMessage: [{
                type: Input
            }], selectAfterDrop: [{
                type: Input
            }], canvasStrokeWidth: [{
                type: Input
            }], paletteStrokeWidth: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], onVertexAdded: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hhcGUubGlicmFyeS5wYWxldHRlLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL3NoYXBlLmxpYnJhcnkucGFsZXR0ZS5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFnQixTQUFTLEVBQWMsS0FBSyxFQUFDLE1BQU0sZUFBZSxDQUFBO0FBRXpFLE9BQU8sRUFJTCxtQkFBbUIsRUFDbkIsb0JBQW9CLEVBQ3BCLEdBQUcsRUFFSixNQUFNLDRCQUE0QixDQUFBO0FBQ25DLE9BQU8sRUFBQywwQkFBMEIsRUFBRSx3QkFBd0IsRUFBQyxNQUFNLFVBQVUsQ0FBQTs7O0FBTzdFOzs7R0FHRztBQUNILE1BQU0sT0FBTyw0QkFBNEI7SUEwRXJDLFlBQW9CLFFBQXVCLEVBQVUsRUFBYTtRQUE5QyxhQUFRLEdBQVIsUUFBUSxDQUFlO1FBQVUsT0FBRSxHQUFGLEVBQUUsQ0FBVztRQXhFcEU7OztXQUdHO1FBQ1EsbUJBQWMsR0FBSSx3QkFBd0IsQ0FBQTtRQUVuRDs7V0FFRztRQUNNLGNBQVMsR0FBVywwQkFBMEIsQ0FBQTtRQVF2RDs7V0FFRztRQUNNLGFBQVEsR0FBUSxFQUFFLENBQUMsRUFBQyxHQUFHLEVBQUUsQ0FBQyxFQUFDLEdBQUcsRUFBRSxDQUFBO1FBRXpDOztXQUVHO1FBQ00sYUFBUSxHQUFRLEVBQUUsQ0FBQyxFQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUMsR0FBRyxFQUFFLENBQUE7UUFFekM7O1dBRUc7UUFDTSxTQUFJLEdBQVUsb0JBQW9CLENBQUMsSUFBSSxDQUFBO1FBRWhEOztXQUVHO1FBQ00sWUFBTyxHQUFVLG9CQUFvQixDQUFDLE1BQU0sQ0FBQTtRQUVyRDs7O1dBR0c7UUFDTSxtQkFBYyxHQUFVLFVBQVUsQ0FBQTtRQUUzQzs7V0FFRztRQUNNLG9CQUFlLEdBQVcsSUFBSSxDQUFBO1FBRXZDOztXQUVHO1FBQ00sc0JBQWlCLEdBQVUsQ0FBQyxDQUFBO1FBRXJDOztXQUVHO1FBQ00sdUJBQWtCLEdBQVcsQ0FBQyxDQUFBO1FBRXpDOzs7V0FHRztRQUNRLGtCQUFhLEdBQXFDLFNBQVMsQ0FBQTtJQVVDLENBQUM7SUFFdEUsZUFBZTtRQUNiLElBQUksQ0FBQyxZQUFZLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLENBQUE7UUFDM0UsSUFBSSxJQUFJLENBQUMsWUFBWSxJQUFJLElBQUksRUFBRTtZQUM3QixHQUFHLENBQUMseUNBQXlDLElBQUksQ0FBQyxjQUFjLHlCQUF5QixDQUFDLENBQUE7U0FDM0Y7YUFBTTtZQUNMLElBQUksQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQyxPQUFPLEVBQUUsRUFBRTtnQkFDbkQsSUFBSSxtQkFBbUIsQ0FBYTtvQkFDbEMsU0FBUyxFQUFFLElBQUksQ0FBQyxFQUFFLENBQUMsYUFBYTtvQkFDaEMsT0FBTztvQkFDUCxVQUFVLEVBQUMsSUFBSSxDQUFDLFVBQVU7b0JBQzFCLFFBQVEsRUFBRSxJQUFJLENBQUMsUUFBUTtvQkFDdkIsUUFBUSxFQUFDLElBQUksQ0FBQyxRQUFRO29CQUN0QixJQUFJLEVBQUUsSUFBSSxDQUFDLElBQUk7b0JBQ2YsT0FBTyxFQUFFLElBQUksQ0FBQyxPQUFPO29CQUNyQixjQUFjLEVBQUUsSUFBSSxDQUFDLGNBQWM7b0JBQ25DLFlBQVksRUFBRSxJQUFJLENBQUMsWUFBWTtvQkFDL0IsZUFBZSxFQUFFLElBQUksQ0FBQyxlQUFlO29CQUNyQyxpQkFBaUIsRUFBRSxJQUFJLENBQUMsaUJBQWlCO29CQUN6QyxrQkFBa0IsRUFBRSxJQUFJLENBQUMsa0JBQWtCO29CQUMzQyxhQUFhLEVBQUMsSUFBSSxDQUFDLGFBQWE7b0JBQ2hDLGFBQWEsRUFBQyxJQUFJLENBQUMsYUFBYTtpQkFDakMsQ0FBQyxDQUFBO1lBQ0osQ0FBQyxDQUFDLENBQUE7U0FDSDtJQUVILENBQUM7K0dBckdRLDRCQUE0QjttR0FBNUIsNEJBQTRCLCtiQVA1QixhQUFhOzs0RkFPYiw0QkFBNEI7a0JBUnhDLFNBQVM7bUJBQUM7b0JBQ1AsUUFBUSxFQUFDLGFBQWE7b0JBQ3RCLFFBQVEsRUFBQyxtQkFBbUI7aUJBQy9COzhIQVdZLGNBQWM7c0JBQXRCLEtBQUs7Z0JBS0csU0FBUztzQkFBakIsS0FBSztnQkFNQyxVQUFVO3NCQUFsQixLQUFLO2dCQUtLLFFBQVE7c0JBQWhCLEtBQUs7Z0JBS0csUUFBUTtzQkFBaEIsS0FBSztnQkFLRyxJQUFJO3NCQUFaLEtBQUs7Z0JBS0csT0FBTztzQkFBZixLQUFLO2dCQU1HLGNBQWM7c0JBQXRCLEtBQUs7Z0JBS0csZUFBZTtzQkFBdkIsS0FBSztnQkFLRyxpQkFBaUI7c0JBQXpCLEtBQUs7Z0JBS0csa0JBQWtCO3NCQUExQixLQUFLO2dCQU1HLGFBQWE7c0JBQXJCLEtBQUs7Z0JBTUMsYUFBYTtzQkFBckIsS0FBSyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7QWZ0ZXJWaWV3SW5pdCwgQ29tcG9uZW50LCBFbGVtZW50UmVmLCBJbnB1dH0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtqc1BsdW1iU2VydmljZX0gZnJvbSBcIi4vanNwbHVtYnRvb2xraXQtc2VydmljZVwiXG5pbXBvcnQge1xuICBPYmplY3REYXRhLFxuICBTaGFwZUxpYnJhcnlJbXBsLFxuICBTaXplLFxuICBTaGFwZUxpYnJhcnlQYWxldHRlLFxuICBTaGFwZUxpYnJhcnlEZWZhdWx0cyxcbiAgbG9nLCBEYXRhR2VuZXJhdG9yRnVuY3Rpb24sXG4gIFZlcnRleCwgRHJvcFRhcmdldEluZm9cbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7REVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSUQsIERFRkFVTFRfU0hBUEVfTElCUkFSWV9JRH0gZnJvbSBcIi4vY29tbW9uXCJcblxuXG5AQ29tcG9uZW50KHtcbiAgICB0ZW1wbGF0ZTpgPGRpdj48L2Rpdj5gLFxuICAgIHNlbGVjdG9yOmBqdGstc2hhcGUtcGFsZXR0ZWBcbn0pXG4vKipcbiAqIFByb3ZpZGVzIGEgcGFsZXR0ZSB0aGF0IHJlbmRlcnMgYSBzaGFwZSBsaWJyYXJ5LCBmcm9tIHdoaWNoIG5ldyB2ZXJ0aWNlcyBjYW4gYmUgZHJhZ2dlZCBvbnRvIGEgc3VyZmFjZS5cbiAqIEBncm91cCBDb21wb25lbnRzXG4gKi9cbmV4cG9ydCBjbGFzcyBTaGFwZUxpYnJhcnlQYWxldHRlQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XG5cbiAgLyoqXG4gICAqIFRoZSBJRCBvZiB0aGUgc2hhcGUgbGlicmFyeSB0byByZW5kZXIuIElmIG5vdCBzcGVjaWZpZWQsIGEgZGVmYXVsdCB3aWxsIGJlIHVzZWQsIHdoaWNoIHN1ZmZpY2VzIGZvciBhcHBsaWNhdGlvbnMgdGhhdFxuICAgKiBhcmUgb25seSB1c2luZyBvbmUgc2hhcGUgbGlicmFyeS5cbiAgICovXG4gICAgQElucHV0KCkgc2hhcGVMaWJyYXJ5SWQ/ID0gREVGQVVMVF9TSEFQRV9MSUJSQVJZX0lEXG5cbiAgICAvKipcbiAgICAgKiBUaGUgSUQgb2YgdGhlIHN1cmZhY2UgdG8gYXR0YWNoIHRvLiBPbmx5IHJlcXVpcmVkIGlmIHlvdSBoYXZlIG1vcmUgdGhhbiBvbmUgc3VyZmFjZSBpbiB5b3VyIHVpLlxuICAgICAqL1xuICAgIEBJbnB1dCgpIHN1cmZhY2VJZD86c3RyaW5nID0gREVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSURcblxuICAvKipcbiAgICogV2hlbiB0aGUgc2hhcGUgbGlicmFyeSBjb250YWlucyBtdWx0aXBsZSBzZXRzLCB1c2UgdGhpcyB0byBpbnN0cnVjdCB0aGUgcGFsZXR0ZSB0aGF0IHlvdSB3YW50IGl0IHRvIGluaXRpYWxseSBsb2FkIGp1c3RcbiAgICogZGlzcGxheWluZyB0aGlzIHNldC4gT3B0aW9uYWwuXG4gICAqL1xuICBASW5wdXQoKSBpbml0aWFsU2V0PzpzdHJpbmdcblxuICAgIC8qKlxuICAgICAqIE9wdGlvbmFsIHNpemUgdG8gdXNlIGZvciBkcmFnZ2VkIGVsZW1lbnRzLlxuICAgICAqL1xuICAgIEBJbnB1dCgpIGRyYWdTaXplOlNpemUgPSB7IHc6MTUwLCBoOjEwMCB9XG5cbiAgICAvKipcbiAgICAgKiBPcHRpb25hbCBzaXplIHRvIHVzZSBmb3IgaWNvbnMuXG4gICAgICovXG4gICAgQElucHV0KCkgaWNvblNpemU6U2l6ZSA9IHsgdzoxNTAsIGg6MTAwIH1cblxuICAgIC8qKlxuICAgICAqIE9wdGlvbmFsIGZpbGwgY29sb3IgdG8gdXNlIGZvciBkcmFnZ2VkIGVsZW1lbnRzLiBUaGlzIHNob3VsZCBiZSBpbiBSR0IgZm9ybWF0LCBfbm90XyBhIGNvbG9yIGxpa2UgJ3doaXRlJyBvciAnY3lhbicgZXRjLlxuICAgICAqL1xuICAgIEBJbnB1dCgpIGZpbGw6c3RyaW5nID0gU2hhcGVMaWJyYXJ5RGVmYXVsdHMuRklMTFxuXG4gICAgLyoqXG4gICAgICogT3B0aW9uYWwgY29sb3IgdG8gdXNlIGZvciBvdXRsaW5lIG9mIGRyYWdnZWQgZWxlbWVudHMuIFNob3VsZCBiZSBpbiBSR0IgZm9ybWF0LlxuICAgICAqL1xuICAgIEBJbnB1dCgpIG91dGxpbmU6c3RyaW5nID0gU2hhcGVMaWJyYXJ5RGVmYXVsdHMuU1RST0tFXG5cbiAgICAvKipcbiAgICAgKiBNZXNzYWdlIHRvIHVzZSBmb3IgdGhlICdzaG93IGFsbCcgb3B0aW9uIGluIHRoZSBzaGFwZSBzZXQgZHJvcCBkb3duIHdoZW4gdGhlcmUgaXMgbW9yZSB0aGFuIG9uZSBzZXQgb2Ygc2hhcGVzLlxuICAgICAqIERlZmF1bHRzIHRvIGBTaG93IGFsbGAuXG4gICAgICovXG4gICAgQElucHV0KCkgc2hvd0FsbE1lc3NhZ2U6c3RyaW5nID0gXCJTaG93IGFsbFwiXG5cbiAgICAvKipcbiAgICAgKiBXaGVuIHRydWUgKHdoaWNoIGlzIHRoZSBkZWZhdWx0KSwgYSBuZXdseSBkcm9wcGVkIHZlcnRleCB3aWxsIGJlIHNldCBhcyB0aGUgdW5kZXJseWluZyBUb29sa2l0J3Mgc2VsZWN0aW9uLlxuICAgICAqL1xuICAgIEBJbnB1dCgpIHNlbGVjdEFmdGVyRHJvcDpib29sZWFuID0gdHJ1ZVxuXG4gICAgLyoqXG4gICAgICogU3Ryb2tlIHdpZHRoIHRvIHVzZSBpbiBzaGFwZXMgb24gdGhlIGNhbnZhcy4gRGVmYXVsdHMgdG8gMi5cbiAgICAgKi9cbiAgICBASW5wdXQoKSBjYW52YXNTdHJva2VXaWR0aDpudW1iZXIgPSAyXG5cbiAgICAvKipcbiAgICAgKiBTdHJva2Ugd2lkdGggdG8gdXNlIGluIHNoYXBlcyBpbiB0aGUgcGFsZXR0ZS4gRGVmYXVsdHMgdG8gMS5cbiAgICAgKi9cbiAgICBASW5wdXQoKSBwYWxldHRlU3Ryb2tlV2lkdGg/Om51bWJlciA9IDFcblxuICAvKipcbiAgICogT3B0aW9uYWwgZnVuY3Rpb24geW91IGNhbiB1c2UgdG8gc2V0IHNvbWUgaW5pdGlhbCBkYXRhIGZvciBhbiBlbGVtZW50IGJlaW5nIGRyYWdnZWQuIE5vdGUgdGhhdCB5b3UgY2Fubm90XG4gICAqIG92ZXJyaWRlIHRoZSBvYmplY3QncyBgdHlwZWAgd2l0aCB0aGlzIGZ1bmN0aW9uLlxuICAgKi9cbiAgICBASW5wdXQoKSBkYXRhR2VuZXJhdG9yOkRhdGFHZW5lcmF0b3JGdW5jdGlvbjxPYmplY3REYXRhPiA9IHVuZGVmaW5lZFxuXG4gIC8qKlxuICAgKiBPcHRpb25hbCBjYWxsYmFjayB0aGF0IHdpbGwgYmUgaW52b2tlZCB3aGVuIGEgbmV3IHZlcnRleCBpcyBkcmFnZ2VkIG9udG8gdGhlIGNhbnZhcy4gSWYgdGhlIHZlcnRleCB3YXMgZHJvcHBlZCBvbiBzb21lXG4gICAqIG5vZGUgb3IgZ3JvdXAsIHRoYXQgdmVydGV4IHdpbGwgYmUgc3VwcGxpZWQgaW4gYGRyb3BUYXJnZXRgLlxuICAgKi9cbiAgQElucHV0KCkgb25WZXJ0ZXhBZGRlZDoodjpWZXJ0ZXgsIGRyb3BUYXJnZXQ/OkRyb3BUYXJnZXRJbmZvKSA9PiBhbnlcblxuICAgIHByaXZhdGUgc2hhcGVMaWJyYXJ5OlNoYXBlTGlicmFyeUltcGw8T2JqZWN0RGF0YT5cblxuICAgIGNvbnN0cnVjdG9yKHByaXZhdGUgJGpzcGx1bWI6anNQbHVtYlNlcnZpY2UsIHByaXZhdGUgZWw6RWxlbWVudFJlZikge31cblxuICAgIG5nQWZ0ZXJWaWV3SW5pdCgpOiB2b2lkIHtcbiAgICAgIHRoaXMuc2hhcGVMaWJyYXJ5ID0gdGhpcy4kanNwbHVtYi5yZXRyaWV2ZVNoYXBlTGlicmFyeSh0aGlzLnNoYXBlTGlicmFyeUlkKVxuICAgICAgaWYgKHRoaXMuc2hhcGVMaWJyYXJ5ID09IG51bGwpIHtcbiAgICAgICAgbG9nKGBDYW5ub3QgcmV0cmlldmUgc2hhcGUgbGlicmFyeSB3aXRoIGlkICR7dGhpcy5zaGFwZUxpYnJhcnlJZH0uIFBhbGV0dGUgY2Fubm90IHJlbmRlcmApXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiRqc3BsdW1iLmdldFN1cmZhY2UodGhpcy5zdXJmYWNlSWQsIChzdXJmYWNlKSA9PiB7XG4gICAgICAgICAgbmV3IFNoYXBlTGlicmFyeVBhbGV0dGU8T2JqZWN0RGF0YT4oe1xuICAgICAgICAgICAgY29udGFpbmVyOiB0aGlzLmVsLm5hdGl2ZUVsZW1lbnQsXG4gICAgICAgICAgICBzdXJmYWNlLFxuICAgICAgICAgICAgaW5pdGlhbFNldDp0aGlzLmluaXRpYWxTZXQsXG4gICAgICAgICAgICBkcmFnU2l6ZTogdGhpcy5kcmFnU2l6ZSxcbiAgICAgICAgICAgIGljb25TaXplOnRoaXMuaWNvblNpemUsXG4gICAgICAgICAgICBmaWxsOiB0aGlzLmZpbGwsXG4gICAgICAgICAgICBvdXRsaW5lOiB0aGlzLm91dGxpbmUsXG4gICAgICAgICAgICBzaG93QWxsTWVzc2FnZTogdGhpcy5zaG93QWxsTWVzc2FnZSxcbiAgICAgICAgICAgIHNoYXBlTGlicmFyeTogdGhpcy5zaGFwZUxpYnJhcnksXG4gICAgICAgICAgICBzZWxlY3RBZnRlckRyb3A6IHRoaXMuc2VsZWN0QWZ0ZXJEcm9wLFxuICAgICAgICAgICAgY2FudmFzU3Ryb2tlV2lkdGg6IHRoaXMuY2FudmFzU3Ryb2tlV2lkdGgsXG4gICAgICAgICAgICBwYWxldHRlU3Ryb2tlV2lkdGg6IHRoaXMucGFsZXR0ZVN0cm9rZVdpZHRoLFxuICAgICAgICAgICAgZGF0YUdlbmVyYXRvcjp0aGlzLmRhdGFHZW5lcmF0b3IsXG4gICAgICAgICAgICBvblZlcnRleEFkZGVkOnRoaXMub25WZXJ0ZXhBZGRlZFxuICAgICAgICAgIH0pXG4gICAgICAgIH0pXG4gICAgICB9XG5cbiAgICB9XG59XG4iXX0=
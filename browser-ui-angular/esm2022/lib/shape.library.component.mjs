import { Component, Input } from "@angular/core";
import { log } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_SHAPE_LIBRARY_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * Provides a means to render an SVG shape into a component.
 * @group Components
 */
export class ShapeLibraryComponent {
    constructor($jsplumb, ref) {
        this.$jsplumb = $jsplumb;
        this.ref = ref;
        /**
         * The ID of the shape library to use. If not specified, a default will be used, which suffices for applications that
         * are only using one shape library.
         */
        this.shapeLibraryId = DEFAULT_SHAPE_LIBRARY_ID;
    }
    _render() {
        const svg = this.ref.nativeElement.childNodes[0];
        const el = this.shapeLibrary.renderCompiledShape(this.obj, this.obj.outlineWidth || 2);
        svg.replaceChildren(el);
        if (this.showLabels) {
            const lbl = this.shapeLibrary.renderShapeLabel(this.obj, this.labelProperty, this.labelStrokeWidth, this.label);
            svg.appendChild(lbl);
        }
    }
    ngAfterViewInit() {
        this.shapeLibrary = this.$jsplumb.retrieveShapeLibrary(this.shapeLibraryId);
        if (this.shapeLibrary == null) {
            log(`Cannot retrieve shape library with id ${this.shapeLibraryId}. SVG shape drawing will not work.`);
        }
        else {
            this._render();
        }
    }
    ngOnChanges(changes) {
        if (this.shapeLibrary != null) {
            this._render();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryComponent, deps: [{ token: i1.jsPlumbService }, { token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: ShapeLibraryComponent, selector: "jtk-shape", inputs: { shapeLibraryId: "shapeLibraryId", obj: "obj", width: "width", height: "height", showLabels: "showLabels", labelProperty: "labelProperty", labelStrokeWidth: "labelStrokeWidth", label: "label" }, usesOnChanges: true, ngImport: i0, template: `<svg:svg [attr.stroke-width]="obj.outlineWidth || 2" attr.fill="{{obj.fill}}" attr.stroke="{{obj.outline}}" style="width:100%;height:100%;inset:0;position:absolute;" preserveAspectRatio="none" attr.viewBox="0 0 {{width}} {{height}}"></svg:svg>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: ShapeLibraryComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<svg:svg [attr.stroke-width]="obj.outlineWidth || 2" attr.fill="{{obj.fill}}" attr.stroke="{{obj.outline}}" style="width:100%;height:100%;inset:0;position:absolute;" preserveAspectRatio="none" attr.viewBox="0 0 {{width}} {{height}}"></svg:svg>`,
                    selector: `jtk-shape`
                }]
        }], ctorParameters: function () { return [{ type: i1.jsPlumbService }, { type: i0.ElementRef }]; }, propDecorators: { shapeLibraryId: [{
                type: Input
            }], obj: [{
                type: Input
            }], width: [{
                type: Input
            }], height: [{
                type: Input
            }], showLabels: [{
                type: Input
            }], labelProperty: [{
                type: Input
            }], labelStrokeWidth: [{
                type: Input
            }], label: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hhcGUubGlicmFyeS5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9zaGFwZS5saWJyYXJ5LmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBRUgsU0FBUyxFQUVULEtBQUssRUFFUixNQUFNLGVBQWUsQ0FBQTtBQUN0QixPQUFPLEVBQUMsR0FBRyxFQUErQixNQUFNLDRCQUE0QixDQUFBO0FBRTVFLE9BQU8sRUFBQyx3QkFBd0IsRUFBQyxNQUFNLFVBQVUsQ0FBQTs7O0FBRWpEOzs7R0FHRztBQUtILE1BQU0sT0FBTyxxQkFBcUI7SUFnRDlCLFlBQW9CLFFBQXVCLEVBQVUsR0FBYztRQUEvQyxhQUFRLEdBQVIsUUFBUSxDQUFlO1FBQVUsUUFBRyxHQUFILEdBQUcsQ0FBVztRQTlDckU7OztXQUdHO1FBQ1EsbUJBQWMsR0FBVyx3QkFBd0IsQ0FBQTtJQTBDYSxDQUFDO0lBRWhFLE9BQU87UUFDYixNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUE7UUFDaEQsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxJQUFJLENBQUMsQ0FBQyxDQUFBO1FBQ3RGLEdBQUcsQ0FBQyxlQUFlLENBQUMsRUFBRSxDQUFDLENBQUE7UUFDdkIsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ25CLE1BQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsYUFBYSxFQUFFLElBQUksQ0FBQyxnQkFBZ0IsRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUE7WUFDL0csR0FBRyxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsQ0FBQTtTQUVyQjtJQUNILENBQUM7SUFFRCxlQUFlO1FBQ1gsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDLG9CQUFvQixDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQTtRQUMzRSxJQUFJLElBQUksQ0FBQyxZQUFZLElBQUksSUFBSSxFQUFFO1lBQzdCLEdBQUcsQ0FBQyx5Q0FBeUMsSUFBSSxDQUFDLGNBQWMsb0NBQW9DLENBQUMsQ0FBQTtTQUN0RzthQUFNO1lBQ0wsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFBO1NBQ2Y7SUFDTCxDQUFDO0lBRUQsV0FBVyxDQUFDLE9BQXNCO1FBQ2hDLElBQUksSUFBSSxDQUFDLFlBQVksSUFBSSxJQUFJLEVBQUU7WUFDN0IsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFBO1NBQ2Y7SUFDSCxDQUFDOytHQTFFUSxxQkFBcUI7bUdBQXJCLHFCQUFxQixrUkFIckIscVBBQXFQOzs0RkFHclAscUJBQXFCO2tCQUpqQyxTQUFTO21CQUFDO29CQUNQLFFBQVEsRUFBQyxxUEFBcVA7b0JBQzlQLFFBQVEsRUFBQyxXQUFXO2lCQUN2Qjs4SEFPWSxjQUFjO3NCQUF0QixLQUFLO2dCQUlHLEdBQUc7c0JBQVgsS0FBSztnQkFNQyxLQUFLO3NCQUFiLEtBQUs7Z0JBS0csTUFBTTtzQkFBZCxLQUFLO2dCQUtHLFVBQVU7c0JBQWxCLEtBQUs7Z0JBS0csYUFBYTtzQkFBckIsS0FBSztnQkFLRyxnQkFBZ0I7c0JBQXhCLEtBQUs7Z0JBT0csS0FBSztzQkFBYixLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgICBBZnRlclZpZXdJbml0LFxuICAgIENvbXBvbmVudCxcbiAgICBFbGVtZW50UmVmLFxuICAgIElucHV0LCBPbkNoYW5nZXMsXG4gICAgU2ltcGxlQ2hhbmdlc1xufSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge2xvZywgT2JqZWN0RGF0YSwgU2hhcGVMaWJyYXJ5SW1wbH0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7anNQbHVtYlNlcnZpY2V9IGZyb20gXCIuL2pzcGx1bWJ0b29sa2l0LXNlcnZpY2VcIlxuaW1wb3J0IHtERUZBVUxUX1NIQVBFX0xJQlJBUllfSUR9IGZyb20gXCIuL2NvbW1vblwiXG5cbi8qKlxuICogUHJvdmlkZXMgYSBtZWFucyB0byByZW5kZXIgYW4gU1ZHIHNoYXBlIGludG8gYSBjb21wb25lbnQuXG4gKiBAZ3JvdXAgQ29tcG9uZW50c1xuICovXG5AQ29tcG9uZW50KHtcbiAgICB0ZW1wbGF0ZTpgPHN2ZzpzdmcgW2F0dHIuc3Ryb2tlLXdpZHRoXT1cIm9iai5vdXRsaW5lV2lkdGggfHwgMlwiIGF0dHIuZmlsbD1cInt7b2JqLmZpbGx9fVwiIGF0dHIuc3Ryb2tlPVwie3tvYmoub3V0bGluZX19XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO2hlaWdodDoxMDAlO2luc2V0OjA7cG9zaXRpb246YWJzb2x1dGU7XCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cIm5vbmVcIiBhdHRyLnZpZXdCb3g9XCIwIDAge3t3aWR0aH19IHt7aGVpZ2h0fX1cIj48L3N2Zzpzdmc+YCxcbiAgICBzZWxlY3RvcjpganRrLXNoYXBlYFxufSlcbmV4cG9ydCBjbGFzcyBTaGFwZUxpYnJhcnlDb21wb25lbnQgaW1wbGVtZW50cyBBZnRlclZpZXdJbml0LCBPbkNoYW5nZXMge1xuXG4gIC8qKlxuICAgKiBUaGUgSUQgb2YgdGhlIHNoYXBlIGxpYnJhcnkgdG8gdXNlLiBJZiBub3Qgc3BlY2lmaWVkLCBhIGRlZmF1bHQgd2lsbCBiZSB1c2VkLCB3aGljaCBzdWZmaWNlcyBmb3IgYXBwbGljYXRpb25zIHRoYXRcbiAgICogYXJlIG9ubHkgdXNpbmcgb25lIHNoYXBlIGxpYnJhcnkuXG4gICAqL1xuICAgIEBJbnB1dCgpIHNoYXBlTGlicmFyeUlkPzpzdHJpbmcgPSBERUZBVUxUX1NIQVBFX0xJQlJBUllfSURcbiAgLyoqXG4gICAqIFRoZSBkYXRhIGZvciB0aGUgdmVydGV4IHRvIHJlbmRlci4gUmVxdWlyZWQuXG4gICAqL1xuICAgIEBJbnB1dCgpIG9iajpPYmplY3REYXRhXG5cbiAgLyoqXG4gICAqIEN1cnJlbnQgd2lkdGggZm9yIHRoZSBzaGFwZS4gQWx0aG91Z2ggaXQgbWF5IHNlZW0gY291bnRlcmludHVpdGl2ZSwgdGhpcyBpcyByZXF1aXJlZCAtIHlvdSdsbCBuZWVkIHRvIHNldCBpdCB0byBgW3dpZHRoXT1cIm9iai53aWR0aFwiYC5cbiAgICogQW5ndWxhcidzIGNoYW5nZSBkZXRlY3Rpb24gd2lsbCBub3QgcGljayB1cCBjaGFuZ2VzIHRvIHRoaXMgb3RoZXJ3aXNlLlxuICAgKi9cbiAgQElucHV0KCkgd2lkdGg6bnVtYmVyXG5cbiAgLyoqXG4gICAqIEN1cnJlbnQgaGVpZ2h0LiBTZWUgbm90ZXMgZm9yIGB3aWR0aGAuXG4gICAqL1xuICBASW5wdXQoKSBoZWlnaHQ6bnVtYmVyXG5cbiAgLyoqXG4gICAqIFdoZXRoZXIgb3Igbm90IHRvIHNob3cgbGFiZWxzLlxuICAgKi9cbiAgQElucHV0KCkgc2hvd0xhYmVsczpib29sZWFuXG5cbiAgLyoqXG4gICAqIERlZmF1bHRzIHRvIGBsYWJlbGAuIFRoZSBuYW1lIG9mIHRoZSBwcm9wZXJ0eSBpbnNpZGUgZWFjaCB2ZXJ0ZXggdGhhdCBjb250YWlucyBpdHMgbGFiZWwuXG4gICAqL1xuICBASW5wdXQoKSBsYWJlbFByb3BlcnR5PzpzdHJpbmdcblxuICAvKipcbiAgICogVGhlIHN0cm9rZSB3aWR0aCB0byB1c2UgZm9yIGxhYmVscy4gT3B0aW9uYWwuIERlZmF1bHRzIHRvIHRoZSBUb29sa2l0J3MgZGVmYXVsdC5cbiAgICovXG4gIEBJbnB1dCgpIGxhYmVsU3Ryb2tlV2lkdGg/OnN0cmluZ1xuXG4gIC8qKlxuICAgKiBPcHRpb25hbCBsYWJlbCB0byB1c2UuIEl0IGlzIGJldHRlciB0byB1c2UgdGhpcyB0aGFuIHRvIHJlbHkgb24gdGhlIGNvbXBvbmVudCBleHRyYWN0aW5nIHRoZVxuICAgKiBsYWJlbCBmcm9tIHRoZSBvYmplY3QgZGF0YSwgYXMgdGhlcmUgYXJlIHNvbWUgc2NlbmFyaW9zIHdoZXJlIHRoZSBjaGFuZ2UgZGV0ZWN0aW9uIGlzIG5vdCBpbnZva2VkXG4gICAqIHdoZW4gcmVseWluZyBvbiB0aGUgYGxhYmVsUHJvcGVydHlgIGFwcHJvYWNoLlxuICAgKi9cbiAgQElucHV0KCkgbGFiZWw/OnN0cmluZ1xuXG5cbiAgICBwcml2YXRlIHNoYXBlTGlicmFyeTpTaGFwZUxpYnJhcnlJbXBsPE9iamVjdERhdGE+XG5cbiAgICBjb25zdHJ1Y3Rvcihwcml2YXRlICRqc3BsdW1iOmpzUGx1bWJTZXJ2aWNlLCBwcml2YXRlIHJlZjpFbGVtZW50UmVmKSB7IH1cblxuICAgIHByaXZhdGUgX3JlbmRlcigpIHtcbiAgICAgIGNvbnN0IHN2ZyA9IHRoaXMucmVmLm5hdGl2ZUVsZW1lbnQuY2hpbGROb2Rlc1swXVxuICAgICAgY29uc3QgZWwgPSB0aGlzLnNoYXBlTGlicmFyeS5yZW5kZXJDb21waWxlZFNoYXBlKHRoaXMub2JqLCB0aGlzLm9iai5vdXRsaW5lV2lkdGggfHwgMilcbiAgICAgIHN2Zy5yZXBsYWNlQ2hpbGRyZW4oZWwpXG4gICAgICBpZiAodGhpcy5zaG93TGFiZWxzKSB7XG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMuc2hhcGVMaWJyYXJ5LnJlbmRlclNoYXBlTGFiZWwodGhpcy5vYmosIHRoaXMubGFiZWxQcm9wZXJ0eSwgdGhpcy5sYWJlbFN0cm9rZVdpZHRoLCB0aGlzLmxhYmVsKVxuICAgICAgICBzdmcuYXBwZW5kQ2hpbGQobGJsKVxuXG4gICAgICB9XG4gICAgfVxuXG4gICAgbmdBZnRlclZpZXdJbml0KCkge1xuICAgICAgICB0aGlzLnNoYXBlTGlicmFyeSA9IHRoaXMuJGpzcGx1bWIucmV0cmlldmVTaGFwZUxpYnJhcnkodGhpcy5zaGFwZUxpYnJhcnlJZClcbiAgICAgICAgaWYgKHRoaXMuc2hhcGVMaWJyYXJ5ID09IG51bGwpIHtcbiAgICAgICAgICBsb2coYENhbm5vdCByZXRyaWV2ZSBzaGFwZSBsaWJyYXJ5IHdpdGggaWQgJHt0aGlzLnNoYXBlTGlicmFyeUlkfS4gU1ZHIHNoYXBlIGRyYXdpbmcgd2lsbCBub3Qgd29yay5gKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuX3JlbmRlcigpXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBuZ09uQ2hhbmdlcyhjaGFuZ2VzOiBTaW1wbGVDaGFuZ2VzKTogdm9pZCB7XG4gICAgICBpZiAodGhpcy5zaGFwZUxpYnJhcnkgIT0gbnVsbCkge1xuICAgICAgICB0aGlzLl9yZW5kZXIoKVxuICAgICAgfVxuICAgIH1cblxufVxuIl19
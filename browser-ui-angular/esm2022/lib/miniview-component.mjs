import { Component, Input } from "@angular/core";
import { MiniviewPlugin } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * A component that provides a miniview.
 * @group Components
 */
export class MiniviewComponent {
    constructor(el, $jsplumb, ngZone) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        this.ngZone = ngZone;
        /**
         * Set this to false if you do not want the Miniview to set itself up inside a `runOutsideAngular` call. We do not recommend
         * this. When the Miniview setup is run inside Angular all of the event bindings from the surface's pan/zoom/drag handlers are piped
         * through Angular, causing change detection events, which can result in a performance hit. We've only added this in case there is
         * an unforeseen backwards compatibility issue in someone's app, but all of our testing of this change suggests that is unlikely.
         */
        this.runInsideAngular = false;
        /**
         * ID of the surface to attach the miniview to. Only required if you have more than one surface in your UI.
         * @public
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        if (!this.surfaceId) {
            throw new Error("surface-id attribute not specified on jsplumb-miniview component");
        }
        const setup = () => this.$jsplumb.addMiniview(this.surfaceId, {
            container: this.el.nativeElement.childNodes[0],
            elementFilter: this.elementFilter,
            typeFunction: this.typeFunction,
            activeTracking: this.activeTracking !== false,
            clickToCenter: this.clickToCenter !== false
        });
        if (this.runInsideAngular) {
            setup();
        }
        else {
            this.ngZone.runOutsideAngular(() => setup());
        }
    }
    /**
     * @internal
     */
    redraw() {
        this.$jsplumb.getSurface(this.surfaceId, (s) => {
            const m = s.getPlugin(MiniviewPlugin.type);
            if (m != null) {
                m.invalidate();
            }
        });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: MiniviewComponent, deps: [{ token: i0.ElementRef }, { token: i1.jsPlumbService }, { token: i0.NgZone }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: MiniviewComponent, selector: "jsplumb-miniview", inputs: { runInsideAngular: "runInsideAngular", surfaceId: "surfaceId", elementFilter: "elementFilter", typeFunction: "typeFunction", activeTracking: "activeTracking", clickToCenter: "clickToCenter" }, ngImport: i0, template: `<div></div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: MiniviewComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'jsplumb-miniview',
                    template: `<div></div>`
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: i1.jsPlumbService }, { type: i0.NgZone }]; }, propDecorators: { runInsideAngular: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], elementFilter: [{
                type: Input
            }], typeFunction: [{
                type: Input
            }], activeTracking: [{
                type: Input
            }], clickToCenter: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWluaXZpZXctY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvanNwbHVtYnRvb2xraXQvYnJvd3Nlci11aS1hbmd1bGFyL3NyYy9saWIvbWluaXZpZXctY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBQyxTQUFTLEVBQWMsS0FBSyxFQUFTLE1BQU0sZUFBZSxDQUFBO0FBRWxFLE9BQU8sRUFBQyxjQUFjLEVBQXVCLE1BQU0sNEJBQTRCLENBQUE7QUFDL0UsT0FBTyxFQUFDLDBCQUEwQixFQUFDLE1BQU0sVUFBVSxDQUFBOzs7QUFFbkQ7OztHQUdHO0FBS0gsTUFBTSxPQUFPLGlCQUFpQjtJQXVDMUIsWUFBb0IsRUFBYSxFQUFVLFFBQXVCLEVBQVUsTUFBYTtRQUFyRSxPQUFFLEdBQUYsRUFBRSxDQUFXO1FBQVUsYUFBUSxHQUFSLFFBQVEsQ0FBZTtRQUFVLFdBQU0sR0FBTixNQUFNLENBQU87UUFyQzNGOzs7OztXQUtHO1FBQ00scUJBQWdCLEdBQUcsS0FBSyxDQUFBO1FBRS9COzs7V0FHRztRQUNNLGNBQVMsR0FBVywwQkFBMEIsQ0FBQztJQXlCcUMsQ0FBQztJQUVoRzs7T0FFRztJQUNILGVBQWU7UUFDVCxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNqQixNQUFNLElBQUksS0FBSyxDQUFDLGtFQUFrRSxDQUFDLENBQUM7U0FDdkY7UUFFRCxNQUFNLEtBQUssR0FBRyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQzFELFNBQVMsRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWEsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDO1lBQzlDLGFBQWEsRUFBRSxJQUFJLENBQUMsYUFBYTtZQUNqQyxZQUFZLEVBQUMsSUFBSSxDQUFDLFlBQVk7WUFDOUIsY0FBYyxFQUFDLElBQUksQ0FBQyxjQUFjLEtBQUssS0FBSztZQUM1QyxhQUFhLEVBQUMsSUFBSSxDQUFDLGFBQWEsS0FBSyxLQUFLO1NBQzdDLENBQUMsQ0FBQTtRQUVKLElBQUksSUFBSSxDQUFDLGdCQUFnQixFQUFFO1lBQ3pCLEtBQUssRUFBRSxDQUFBO1NBQ1I7YUFBTTtZQUNMLElBQUksQ0FBQyxNQUFNLENBQUMsaUJBQWlCLENBQUMsR0FBRyxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQTtTQUM3QztJQUNILENBQUM7SUFFSDs7T0FFRztJQUNILE1BQU07UUFDQSxJQUFJLENBQUMsUUFBUSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUU7WUFDbkQsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLFNBQVMsQ0FBaUIsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFBO1lBQzFELElBQUksQ0FBQyxJQUFJLElBQUksRUFBRTtnQkFDWCxDQUFDLENBQUMsVUFBVSxFQUFFLENBQUE7YUFDakI7UUFDTCxDQUFDLENBQUMsQ0FBQTtJQUNOLENBQUM7K0dBMUVRLGlCQUFpQjttR0FBakIsaUJBQWlCLGtRQUZoQixhQUFhOzs0RkFFZCxpQkFBaUI7a0JBSjdCLFNBQVM7bUJBQUM7b0JBQ1AsUUFBUSxFQUFFLGtCQUFrQjtvQkFDNUIsUUFBUSxFQUFFLGFBQWE7aUJBQzFCO21KQVNVLGdCQUFnQjtzQkFBeEIsS0FBSztnQkFNSyxTQUFTO3NCQUFqQixLQUFLO2dCQU1HLGFBQWE7c0JBQXJCLEtBQUs7Z0JBT0csWUFBWTtzQkFBcEIsS0FBSztnQkFLRyxjQUFjO3NCQUF0QixLQUFLO2dCQUtHLGFBQWE7c0JBQXJCLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge0NvbXBvbmVudCwgRWxlbWVudFJlZiwgSW5wdXQsIE5nWm9uZX0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtqc1BsdW1iU2VydmljZX0gZnJvbSBcIi4vanNwbHVtYnRvb2xraXQtc2VydmljZVwiXG5pbXBvcnQge01pbml2aWV3UGx1Z2luLCBHcm91cCwgTm9kZSwgU3VyZmFjZX0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7REVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSUR9IGZyb20gXCIuL2NvbW1vblwiXG5cbi8qKlxuICogQSBjb21wb25lbnQgdGhhdCBwcm92aWRlcyBhIG1pbml2aWV3LlxuICogQGdyb3VwIENvbXBvbmVudHNcbiAqL1xuQENvbXBvbmVudCh7XG4gICAgc2VsZWN0b3I6ICdqc3BsdW1iLW1pbml2aWV3JyxcbiAgICB0ZW1wbGF0ZTogYDxkaXY+PC9kaXY+YFxufSlcbmV4cG9ydCBjbGFzcyBNaW5pdmlld0NvbXBvbmVudCB7XG5cbiAgLyoqXG4gICAqIFNldCB0aGlzIHRvIGZhbHNlIGlmIHlvdSBkbyBub3Qgd2FudCB0aGUgTWluaXZpZXcgdG8gc2V0IGl0c2VsZiB1cCBpbnNpZGUgYSBgcnVuT3V0c2lkZUFuZ3VsYXJgIGNhbGwuIFdlIGRvIG5vdCByZWNvbW1lbmRcbiAgICogdGhpcy4gV2hlbiB0aGUgTWluaXZpZXcgc2V0dXAgaXMgcnVuIGluc2lkZSBBbmd1bGFyIGFsbCBvZiB0aGUgZXZlbnQgYmluZGluZ3MgZnJvbSB0aGUgc3VyZmFjZSdzIHBhbi96b29tL2RyYWcgaGFuZGxlcnMgYXJlIHBpcGVkXG4gICAqIHRocm91Z2ggQW5ndWxhciwgY2F1c2luZyBjaGFuZ2UgZGV0ZWN0aW9uIGV2ZW50cywgd2hpY2ggY2FuIHJlc3VsdCBpbiBhIHBlcmZvcm1hbmNlIGhpdC4gV2UndmUgb25seSBhZGRlZCB0aGlzIGluIGNhc2UgdGhlcmUgaXNcbiAgICogYW4gdW5mb3Jlc2VlbiBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eSBpc3N1ZSBpbiBzb21lb25lJ3MgYXBwLCBidXQgYWxsIG9mIG91ciB0ZXN0aW5nIG9mIHRoaXMgY2hhbmdlIHN1Z2dlc3RzIHRoYXQgaXMgdW5saWtlbHkuXG4gICAqL1xuICBASW5wdXQoKSBydW5JbnNpZGVBbmd1bGFyID0gZmFsc2VcblxuICAgIC8qKlxuICAgICAqIElEIG9mIHRoZSBzdXJmYWNlIHRvIGF0dGFjaCB0aGUgbWluaXZpZXcgdG8uIE9ubHkgcmVxdWlyZWQgaWYgeW91IGhhdmUgbW9yZSB0aGFuIG9uZSBzdXJmYWNlIGluIHlvdXIgVUkuXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIEBJbnB1dCgpIHN1cmZhY2VJZD86c3RyaW5nID0gREVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSUQ7XG5cbiAgICAvKipcbiAgICAgKiBPcHRpb25hbCBmaWx0ZXIgdG8gZGV0ZXJtaW5lIHdoZXRoZXIgb3Igbm90IGluY2x1ZGUgYSBnaXZlbiB2ZXJ0ZXggaW4gdGhlIG1pbml2aWV3XG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIEBJbnB1dCgpIGVsZW1lbnRGaWx0ZXI/OiAob2JqOiBOb2RlfEdyb3VwKSA9PiBib29sZWFuO1xuXG4gICAgLyoqXG4gICAgICogT3B0aW9uYWwgZnVuY3Rpb24gdG8gZGV0ZXJtaW5lIGEgYHR5cGVgIGZvciBlYWNoIHZlcnRleCwgd2hpY2ggaXMgdGhlbiB3cml0dGVuIGFzIGFuIGF0dHJpYnV0ZSBvbnRvIHRoZSBET00gZWxlbWVudFxuICAgICAqIHJlcHJlc2VudGluZyB0aGUgdmVydGV4IGluIHRoZSBtaW5pdmlldy5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgQElucHV0KCkgdHlwZUZ1bmN0aW9uPzoob2JqOk5vZGV8R3JvdXApID0+IHN0cmluZztcblxuICAgIC8qKlxuICAgICAqIFdoZXRoZXIgb3Igbm90IHRvIG1vdmUgbWluaXZpZXcgZWxlbWVudHMgYXQgdGhlIHNhbWUgdGltZSBhcyB0aGVpciByZWxhdGVkIHN1cmZhY2UgZWxlbWVudCBpcyBiZWluZyBkcmFnZ2VkLiBEZWZhdWx0cyB0byB0cnVlLlxuICAgICAqL1xuICAgIEBJbnB1dCgpIGFjdGl2ZVRyYWNraW5nPzpib29sZWFuO1xuXG4gICAgLyoqXG4gICAgICogRGVmYXVsdHMgdG8gdHJ1ZSwgbWVhbmluZyBhIGNsaWNrIG9uIGEgbm9kZS9ncm91cCBpbiB0aGUgbWluaXZpZXcgd2lsbCBjYXVzZSB0aGF0IG5vZGUvZ3JvdXAgdG8gYmUgY2VudGVyZWQgaW4gdGhlIHJlbGF0ZWQgc3VyZmFjZS5cbiAgICAgKi9cbiAgICBASW5wdXQoKSBjbGlja1RvQ2VudGVyPzpib29sZWFuXG5cbiAgICBjb25zdHJ1Y3Rvcihwcml2YXRlIGVsOkVsZW1lbnRSZWYsIHByaXZhdGUgJGpzcGx1bWI6anNQbHVtYlNlcnZpY2UsIHByaXZhdGUgbmdab25lOk5nWm9uZSkgeyB9XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgbmdBZnRlclZpZXdJbml0KCkge1xuICAgICAgICBpZiAoIXRoaXMuc3VyZmFjZUlkKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJzdXJmYWNlLWlkIGF0dHJpYnV0ZSBub3Qgc3BlY2lmaWVkIG9uIGpzcGx1bWItbWluaXZpZXcgY29tcG9uZW50XCIpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2V0dXAgPSAoKSA9PiB0aGlzLiRqc3BsdW1iLmFkZE1pbml2aWV3KHRoaXMuc3VyZmFjZUlkLCB7XG4gICAgICAgICAgICBjb250YWluZXI6IHRoaXMuZWwubmF0aXZlRWxlbWVudC5jaGlsZE5vZGVzWzBdLFxuICAgICAgICAgICAgZWxlbWVudEZpbHRlcjogdGhpcy5lbGVtZW50RmlsdGVyLFxuICAgICAgICAgICAgdHlwZUZ1bmN0aW9uOnRoaXMudHlwZUZ1bmN0aW9uLFxuICAgICAgICAgICAgYWN0aXZlVHJhY2tpbmc6dGhpcy5hY3RpdmVUcmFja2luZyAhPT0gZmFsc2UsXG4gICAgICAgICAgICBjbGlja1RvQ2VudGVyOnRoaXMuY2xpY2tUb0NlbnRlciAhPT0gZmFsc2VcbiAgICAgICAgfSlcblxuICAgICAgaWYgKHRoaXMucnVuSW5zaWRlQW5ndWxhcikge1xuICAgICAgICBzZXR1cCgpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm5nWm9uZS5ydW5PdXRzaWRlQW5ndWxhcigoKSA9PiBzZXR1cCgpKVxuICAgICAgfVxuICAgIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICByZWRyYXcoKSB7XG4gICAgICAgIHRoaXMuJGpzcGx1bWIuZ2V0U3VyZmFjZSh0aGlzLnN1cmZhY2VJZCwgKHM6U3VyZmFjZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgbSA9IHMuZ2V0UGx1Z2luPE1pbml2aWV3UGx1Z2luPihNaW5pdmlld1BsdWdpbi50eXBlKVxuICAgICAgICAgICAgaWYgKG0gIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIG0uaW52YWxpZGF0ZSgpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgfVxufVxuIl19
import { Directive, Input } from "@angular/core";
import { DEFAULT, DropManager } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * @internal
 */
export class DragDropComponent {
    constructor(el, $jsplumb) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        /**
         * ID of the surface to attach to. Optional, only required if your UI has more than one surface.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    ngAfterViewInit() {
        if (!this.surfaceId)
            throw new Error("jsplumb-drag-drop: surfaceId attribute not set.");
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            let params = {
                source: this.el.nativeElement,
                selector: this.selector,
                canvasSelector: this.canvasSelector || "",
                surface: surface,
                dataGenerator: (_el) => {
                    if (!this.dataGenerator) {
                        return { type: DEFAULT };
                    }
                    else {
                        return this.dataGenerator(_el);
                    }
                }
            };
            if (this.onEdgeDrop) {
                params.onEdgeDrop = (data, edge, el, evt, pageLocation) => {
                    let positionOnSurface = surface.fromPageLocation(pageLocation.x, pageLocation.y);
                    this.onEdgeDrop(surface, data, edge, positionOnSurface, el, evt, pageLocation);
                };
            }
            if (this.onCanvasDrop) {
                params.onCanvasDrop = (data, canvasPosition, draggedElement, e, position) => {
                    this.onCanvasDrop(surface, data, position);
                };
            }
            if (this.onDrop) {
                params.onDrop = (data, target, draggedElement, e, position) => {
                    this.onDrop(surface, data, target, position, draggedElement, e);
                };
            }
            this.dropManager = new DropManager(params);
        }, null);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DragDropComponent, deps: [{ token: i0.ElementRef }, { token: i1.jsPlumbService }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: DragDropComponent, selector: "[jsplumb-drag-drop]", inputs: { selector: "selector", surfaceId: "surfaceId", dataGenerator: "dataGenerator", onEdgeDrop: "onEdgeDrop", onCanvasDrop: "onCanvasDrop", onDrop: "onDrop", canvasSelector: "canvasSelector" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DragDropComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: "[jsplumb-drag-drop]"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: i1.jsPlumbService }]; }, propDecorators: { selector: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], onEdgeDrop: [{
                type: Input
            }], onCanvasDrop: [{
                type: Input
            }], onDrop: [{
                type: Input
            }], canvasSelector: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcC1jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9kcm9wLWNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUMsU0FBUyxFQUFjLEtBQUssRUFBQyxNQUFNLGVBQWUsQ0FBQTtBQUUxRCxPQUFPLEVBQ2tCLE9BQU8sRUFDOUIsV0FBVyxFQU9aLE1BQU0sNEJBQTRCLENBQUE7QUFDbkMsT0FBTyxFQUFDLDBCQUEwQixFQUFDLE1BQU0sVUFBVSxDQUFBOzs7QUFFbkQ7O0dBRUc7QUFJSCxNQUFNLE9BQU8saUJBQWlCO0lBQzVCLFlBQW9CLEVBQWEsRUFBVSxRQUF1QjtRQUE5QyxPQUFFLEdBQUYsRUFBRSxDQUFXO1FBQVUsYUFBUSxHQUFSLFFBQVEsQ0FBZTtRQU9sRTs7V0FFRztRQUNNLGNBQVMsR0FBVywwQkFBMEIsQ0FBQTtJQVZjLENBQUM7SUE2QnRFLGVBQWU7UUFFYixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVM7WUFBRSxNQUFNLElBQUksS0FBSyxDQUFDLGlEQUFpRCxDQUFDLENBQUE7UUFFdkYsSUFBSSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLE9BQWUsRUFBRSxFQUFFO1lBRTNELElBQUksTUFBTSxHQUF5QjtnQkFFakMsTUFBTSxFQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsYUFBYTtnQkFDNUIsUUFBUSxFQUFDLElBQUksQ0FBQyxRQUFRO2dCQUN0QixjQUFjLEVBQUUsSUFBSSxDQUFDLGNBQWMsSUFBSSxFQUFFO2dCQUV6QyxPQUFPLEVBQUMsT0FBTztnQkFFZixhQUFhLEVBQUMsQ0FBQyxHQUFlLEVBQUUsRUFBRTtvQkFDaEMsSUFBSSxDQUFDLElBQUksQ0FBQyxhQUFhLEVBQUU7d0JBQ3ZCLE9BQU8sRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFRLENBQUE7cUJBQy9CO3lCQUFNO3dCQUNMLE9BQU8sSUFBSSxDQUFDLGFBQWEsQ0FBQyxHQUFHLENBQUMsQ0FBQTtxQkFDL0I7Z0JBQ0gsQ0FBQzthQUNGLENBQUE7WUFFRCxJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7Z0JBQ25CLE1BQU0sQ0FBQyxVQUFVLEdBQUcsQ0FBQyxJQUFRLEVBQUUsSUFBUyxFQUFFLEVBQWMsRUFBRSxHQUFTLEVBQUUsWUFBb0IsRUFBRSxFQUFFO29CQUUzRixJQUFJLGlCQUFpQixHQUFHLE9BQU8sQ0FBQyxnQkFBZ0IsQ0FBQyxZQUFZLENBQUMsQ0FBQyxFQUFFLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQTtvQkFDaEYsSUFBSSxDQUFDLFVBQVUsQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxpQkFBaUIsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLFlBQVksQ0FBQyxDQUFBO2dCQUNoRixDQUFDLENBQUE7YUFDRjtZQUVELElBQUksSUFBSSxDQUFDLFlBQVksRUFBRTtnQkFDckIsTUFBTSxDQUFDLFlBQVksR0FBRyxDQUFDLElBQU0sRUFBRSxjQUFzQixFQUFFLGNBQTJCLEVBQUUsQ0FBUSxFQUFFLFFBQWlCLEVBQUUsRUFBRTtvQkFDakgsSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLFFBQVEsQ0FBQyxDQUFBO2dCQUM1QyxDQUFDLENBQUE7YUFDRjtZQUVELElBQUksSUFBSSxDQUFDLE1BQU0sRUFBRTtnQkFDZixNQUFNLENBQUMsTUFBTSxHQUFHLENBQUMsSUFBUSxFQUFFLE1BQWlCLEVBQUUsY0FBMEIsRUFBRSxDQUFPLEVBQUUsUUFBZ0IsRUFBRSxFQUFFO29CQUNyRyxJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxjQUFjLEVBQUUsQ0FBQyxDQUFDLENBQUE7Z0JBQ2pFLENBQUMsQ0FBQTthQUNGO1lBRUQsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLFdBQVcsQ0FBQyxNQUFNLENBQUMsQ0FBQTtRQUU1QyxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUE7SUFDVixDQUFDOytHQTVFVSxpQkFBaUI7bUdBQWpCLGlCQUFpQjs7NEZBQWpCLGlCQUFpQjtrQkFIN0IsU0FBUzttQkFBQztvQkFDVCxRQUFRLEVBQUUscUJBQXFCO2lCQUNoQzs4SEFRVSxRQUFRO3NCQUFoQixLQUFLO2dCQUlHLFNBQVM7c0JBQWpCLEtBQUs7Z0JBTUcsYUFBYTtzQkFBckIsS0FBSztnQkFPRyxVQUFVO3NCQUFsQixLQUFLO2dCQUNHLFlBQVk7c0JBQXBCLEtBQUs7Z0JBQ0csTUFBTTtzQkFBZCxLQUFLO2dCQUVHLGNBQWM7c0JBQXRCLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge0RpcmVjdGl2ZSwgRWxlbWVudFJlZiwgSW5wdXR9IGZyb20gXCJAYW5ndWxhci9jb3JlXCJcbmltcG9ydCB7anNQbHVtYlNlcnZpY2V9IGZyb20gXCIuL2pzcGx1bWJ0b29sa2l0LXNlcnZpY2VcIlxuaW1wb3J0IHtcbiAgRGF0YUdlbmVyYXRvckZ1bmN0aW9uLCBERUZBVUxULFxuICBEcm9wTWFuYWdlcixcbiAgRHJvcE1hbmFnZXJPcHRpb25zLFxuICBFZGdlLFxuICBHcm91cCxcbiAgTm9kZSxcbiAgUG9pbnRYWSxcbiAgU3VyZmFjZVxufSBmcm9tIFwiQGpzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWlcIlxuaW1wb3J0IHtERUZBVUxUX0FOR1VMQVJfU1VSRkFDRV9JRH0gZnJvbSBcIi4vY29tbW9uXCJcblxuLyoqXG4gKiBAaW50ZXJuYWxcbiAqL1xuQERpcmVjdGl2ZSh7XG4gIHNlbGVjdG9yOiBcIltqc3BsdW1iLWRyYWctZHJvcF1cIlxufSlcbmV4cG9ydCBjbGFzcyBEcmFnRHJvcENvbXBvbmVudDxUPiAgICB7XG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgZWw6RWxlbWVudFJlZiwgcHJpdmF0ZSAkanNwbHVtYjpqc1BsdW1iU2VydmljZSkge31cblxuICAvKipcbiAgICogQ1NTMyBzZWxlY3RvciBpZGVudGlmeWluZyB0aGUgY2hpbGQgZWxlbWVudHMgb2YgdGhlIHRoZSBlbGVtZW50IG9uIHdoaWNoIHRoaXMgZGlyZWN0aXZlIHdhcyBkZWNsYXJlZCB0aGF0XG4gICAqIGFjdCBhcyBkcmFnIHNvdXJjZXMuIE9wdGlvbmFsOyBpZiBvbWl0dGVkIEpzUGx1bWIgd2lsbCB1c2Uge0BsaW5rIERFRkFVTFRfUEFMRVRURV9TRUxFQ1RPUn0uXG4gICAqL1xuICBASW5wdXQoKSBzZWxlY3Rvcj86c3RyaW5nXG4gIC8qKlxuICAgKiBJRCBvZiB0aGUgc3VyZmFjZSB0byBhdHRhY2ggdG8uIE9wdGlvbmFsLCBvbmx5IHJlcXVpcmVkIGlmIHlvdXIgVUkgaGFzIG1vcmUgdGhhbiBvbmUgc3VyZmFjZS5cbiAgICovXG4gIEBJbnB1dCgpIHN1cmZhY2VJZD86c3RyaW5nID0gREVGQVVMVF9BTkdVTEFSX1NVUkZBQ0VfSURcbiAgLyoqXG4gICAqIEZ1bmN0aW9uIHRvIHVzZSB0byBnZW5lcmF0ZSBhbiBpbml0aWFsIHBheWxvYWQgd2hlbiB0aGUgdXNlciBzdGFydHMgdG8gZHJhZyBzb21ldGhpbmcgZnJvbSB0aGlzIGNvbXBvbmVudC4gT3B0aW9uYWwsXG4gICAqIGFuZCBpZiBvbWl0dGVkIEpzUGx1bWIgd2lsbCB1c2UgYSBkZWZhdWx0IGRhdGEgZ2VuZXJhdG9yIHRoYXQgZXh0cmFjdHMgZGF0YSB2YWx1ZXMgZnJvbSBhbnkgYGRhdGEtanRrLSoqKmAgYXR0cmlidXRlc1xuICAgKiBvbiB0aGUgZWxlbWVudCBiZWluZyBkcmFnZ2VkLlxuICAgKi9cbiAgQElucHV0KCkgZGF0YUdlbmVyYXRvcj86RGF0YUdlbmVyYXRvckZ1bmN0aW9uPFQ+XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgZHJvcE1hbmFnZXI6RHJvcE1hbmFnZXI8VD5cblxuICBASW5wdXQoKSBvbkVkZ2VEcm9wOihzdXJmYWNlOlN1cmZhY2UsIGRhdGE6YW55LCBlZGdlOkVkZ2UsIHBvc2l0aW9uT25TdXJmYWNlOlBvaW50WFksIGU6RWxlbWVudCwgZXZ0OkV2ZW50LCBwYWdlTG9jYXRpb246UG9pbnRYWSkgPT4gYW55XG4gIEBJbnB1dCgpIG9uQ2FudmFzRHJvcDooc3VyZmFjZTpTdXJmYWNlLCBkYXRhOmFueSwgcG9zaXRpb246UG9pbnRYWSkgPT4gYW55XG4gIEBJbnB1dCgpIG9uRHJvcDooc3VyZmFjZTpTdXJmYWNlLCBkYXRhOmFueSwgdGFyZ2V0Ok5vZGV8R3JvdXAsIHBvc2l0aW9uOlBvaW50WFksIGRyYWdnZWRFbGVtZW50OkhUTUxFbGVtZW50LCBlOkV2ZW50KSA9PiBhbnlcblxuICBASW5wdXQoKSBjYW52YXNTZWxlY3RvcjpzdHJpbmdcblxuICBuZ0FmdGVyVmlld0luaXQoKSB7XG5cbiAgICBpZiAoIXRoaXMuc3VyZmFjZUlkKSB0aHJvdyBuZXcgRXJyb3IoXCJqc3BsdW1iLWRyYWctZHJvcDogc3VyZmFjZUlkIGF0dHJpYnV0ZSBub3Qgc2V0LlwiKVxuXG4gICAgdGhpcy4kanNwbHVtYi5nZXRTdXJmYWNlKHRoaXMuc3VyZmFjZUlkLCAoc3VyZmFjZTpTdXJmYWNlKSA9PiB7XG5cbiAgICAgIGxldCBwYXJhbXM6RHJvcE1hbmFnZXJPcHRpb25zPFQ+ID0ge1xuXG4gICAgICAgIHNvdXJjZTp0aGlzLmVsLm5hdGl2ZUVsZW1lbnQsXG4gICAgICAgIHNlbGVjdG9yOnRoaXMuc2VsZWN0b3IsXG4gICAgICAgIGNhbnZhc1NlbGVjdG9yOiB0aGlzLmNhbnZhc1NlbGVjdG9yIHx8IFwiXCIsXG5cbiAgICAgICAgc3VyZmFjZTpzdXJmYWNlLFxuXG4gICAgICAgIGRhdGFHZW5lcmF0b3I6KF9lbDpIVE1MRWxlbWVudCkgPT4ge1xuICAgICAgICAgIGlmICghdGhpcy5kYXRhR2VuZXJhdG9yKSB7XG4gICAgICAgICAgICByZXR1cm4geyB0eXBlOiBERUZBVUxUfSBhcyBhbnlcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZGF0YUdlbmVyYXRvcihfZWwpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLm9uRWRnZURyb3ApIHtcbiAgICAgICAgcGFyYW1zLm9uRWRnZURyb3AgPSAoZGF0YTphbnksIGVkZ2U6RWRnZSwgZWw6SFRNTEVsZW1lbnQsIGV2dDpFdmVudCwgcGFnZUxvY2F0aW9uOlBvaW50WFkpID0+IHtcblxuICAgICAgICAgIGxldCBwb3NpdGlvbk9uU3VyZmFjZSA9IHN1cmZhY2UuZnJvbVBhZ2VMb2NhdGlvbihwYWdlTG9jYXRpb24ueCwgcGFnZUxvY2F0aW9uLnkpXG4gICAgICAgICAgdGhpcy5vbkVkZ2VEcm9wKHN1cmZhY2UsIGRhdGEsIGVkZ2UsIHBvc2l0aW9uT25TdXJmYWNlLCBlbCwgZXZ0LCBwYWdlTG9jYXRpb24pXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMub25DYW52YXNEcm9wKSB7XG4gICAgICAgIHBhcmFtcy5vbkNhbnZhc0Ryb3AgPSAoZGF0YTpULCBjYW52YXNQb3NpdGlvbjpQb2ludFhZLCBkcmFnZ2VkRWxlbWVudD86SFRNTEVsZW1lbnQsIGU/OkV2ZW50LCBwb3NpdGlvbj86UG9pbnRYWSkgPT4ge1xuICAgICAgICAgIHRoaXMub25DYW52YXNEcm9wKHN1cmZhY2UsIGRhdGEsIHBvc2l0aW9uKVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLm9uRHJvcCkge1xuICAgICAgICBwYXJhbXMub25Ecm9wID0gKGRhdGE6YW55LCB0YXJnZXQ6Tm9kZXxHcm91cCwgZHJhZ2dlZEVsZW1lbnQ6SFRNTEVsZW1lbnQsIGU6RXZlbnQsIHBvc2l0aW9uOlBvaW50WFkpID0+IHtcbiAgICAgICAgICB0aGlzLm9uRHJvcChzdXJmYWNlLCBkYXRhLCB0YXJnZXQsIHBvc2l0aW9uLCBkcmFnZ2VkRWxlbWVudCwgZSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB0aGlzLmRyb3BNYW5hZ2VyID0gbmV3IERyb3BNYW5hZ2VyKHBhcmFtcylcblxuICAgIH0sIG51bGwpXG4gIH1cbn1cbiJdfQ==
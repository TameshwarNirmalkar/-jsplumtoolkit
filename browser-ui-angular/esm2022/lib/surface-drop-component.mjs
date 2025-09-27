import { SurfaceDropManager } from "@jsplumbtoolkit/browser-ui";
import { Directive, Input } from "@angular/core";
import { DEFAULT_ANGULAR_SURFACE_ID } from "./common";
import * as i0 from "@angular/core";
import * as i1 from "./jsplumbtoolkit-service";
/**
 * This directive provides a means for you to configure the ability to drag/drop nodes and groups from some part of your UI
 * into the canvas.
 * @group Components
 */
export class SurfaceDropComponent {
    constructor(el, $jsplumb) {
        this.el = el;
        this.$jsplumb = $jsplumb;
        /**
         * ID of the surface to attach to. Only required if you have more than one surface in your UI.
         * @public
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        if (!this.surfaceId)
            throw new Error("jsplumb-surface-drop: surfaceId attribute not set.");
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            let self = this;
            let params = {
                source: self.el.nativeElement,
                selector: self.selector,
                canvasSelector: self.canvasSelector || "",
                surface: surface,
                allowDropOnEdge: this.allowDropOnEdge !== "false",
                allowDropOnCanvas: this.allowDropOnCanvas !== "false",
                allowDropOnGroup: this.allowDropOnGroup !== "false",
                allowDropOnNode: this.allowDropOnNode === "true"
            };
            if (this.dataGenerator != null) {
                params.dataGenerator = this.dataGenerator;
            }
            if (this.typeGenerator != null) {
                params.typeGenerator = this.typeGenerator;
            }
            if (this.groupIdentifier != null) {
                params.groupIdentifier = this.groupIdentifier;
            }
            if (this.onVertexAdded != null) {
                params.onVertexAdded = this.onVertexAdded;
            }
            if (this.dragSize != null) {
                params.dragSize = this.dragSize;
            }
            if (this.canvasDropFilter != null) {
                params.canvasDropFilter = this.canvasDropFilter;
            }
            this.dropManager = new SurfaceDropManager(params);
        }, null);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceDropComponent, deps: [{ token: i0.ElementRef }, { token: i1.jsPlumbService }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: SurfaceDropComponent, selector: "[jsplumb-surface-drop]", inputs: { selector: "selector", surfaceId: "surfaceId", dataGenerator: "dataGenerator", typeGenerator: "typeGenerator", groupIdentifier: "groupIdentifier", canvasSelector: "canvasSelector", allowDropOnEdge: "allowDropOnEdge", allowDropOnGroup: "allowDropOnGroup", allowDropOnCanvas: "allowDropOnCanvas", allowDropOnNode: "allowDropOnNode", onVertexAdded: "onVertexAdded", dragSize: "dragSize", canvasDropFilter: "canvasDropFilter" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: SurfaceDropComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: "[jsplumb-surface-drop]"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }, { type: i1.jsPlumbService }]; }, propDecorators: { selector: [{
                type: Input
            }], surfaceId: [{
                type: Input
            }], dataGenerator: [{
                type: Input
            }], typeGenerator: [{
                type: Input
            }], groupIdentifier: [{
                type: Input
            }], canvasSelector: [{
                type: Input
            }], allowDropOnEdge: [{
                type: Input
            }], allowDropOnGroup: [{
                type: Input
            }], allowDropOnCanvas: [{
                type: Input
            }], allowDropOnNode: [{
                type: Input
            }], onVertexAdded: [{
                type: Input
            }], dragSize: [{
                type: Input
            }], canvasDropFilter: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VyZmFjZS1kcm9wLWNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL3N1cmZhY2UtZHJvcC1jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUlMLGtCQUFrQixFQUVuQixNQUFNLDRCQUE0QixDQUFBO0FBQ25DLE9BQU8sRUFBQyxTQUFTLEVBQWMsS0FBSyxFQUFDLE1BQU0sZUFBZSxDQUFBO0FBRTFELE9BQU8sRUFBQywwQkFBMEIsRUFBQyxNQUFNLFVBQVUsQ0FBQTs7O0FBSW5EOzs7O0dBSUc7QUFJSCxNQUFNLE9BQU8sb0JBQW9CO0lBQy9CLFlBQW9CLEVBQWEsRUFBVSxRQUF1QjtRQUE5QyxPQUFFLEdBQUYsRUFBRSxDQUFXO1FBQVUsYUFBUSxHQUFSLFFBQVEsQ0FBZTtRQVNsRTs7O1dBR0c7UUFDTSxjQUFTLEdBQVcsMEJBQTBCLENBQUE7SUFiYyxDQUFDO0lBaUZ0RTs7T0FFRztJQUNILGVBQWU7UUFFYixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVM7WUFBRSxNQUFNLElBQUksS0FBSyxDQUFDLG9EQUFvRCxDQUFDLENBQUE7UUFFMUYsSUFBSSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLE9BQWUsRUFBRSxFQUFFO1lBRTNELElBQUksSUFBSSxHQUFHLElBQUksQ0FBQztZQUVoQixJQUFJLE1BQU0sR0FBZ0M7Z0JBRXhDLE1BQU0sRUFBQyxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWE7Z0JBQzVCLFFBQVEsRUFBQyxJQUFJLENBQUMsUUFBUTtnQkFDdEIsY0FBYyxFQUFDLElBQUksQ0FBQyxjQUFjLElBQUksRUFBRTtnQkFFeEMsT0FBTyxFQUFDLE9BQU87Z0JBRWYsZUFBZSxFQUFDLElBQUksQ0FBQyxlQUFlLEtBQUssT0FBTztnQkFDaEQsaUJBQWlCLEVBQUMsSUFBSSxDQUFDLGlCQUFpQixLQUFLLE9BQU87Z0JBQ3BELGdCQUFnQixFQUFDLElBQUksQ0FBQyxnQkFBZ0IsS0FBSyxPQUFPO2dCQUNsRCxlQUFlLEVBQUMsSUFBSSxDQUFDLGVBQWUsS0FBSyxNQUFNO2FBRWhELENBQUE7WUFFRCxJQUFJLElBQUksQ0FBQyxhQUFhLElBQUksSUFBSSxFQUFFO2dCQUM5QixNQUFNLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQyxhQUFhLENBQUE7YUFDMUM7WUFFRCxJQUFJLElBQUksQ0FBQyxhQUFhLElBQUksSUFBSSxFQUFFO2dCQUM5QixNQUFNLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQyxhQUFhLENBQUE7YUFDMUM7WUFFRCxJQUFJLElBQUksQ0FBQyxlQUFlLElBQUksSUFBSSxFQUFFO2dCQUNoQyxNQUFNLENBQUMsZUFBZSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUE7YUFDOUM7WUFFRCxJQUFJLElBQUksQ0FBQyxhQUFhLElBQUksSUFBSSxFQUFFO2dCQUM5QixNQUFNLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQyxhQUFhLENBQUE7YUFDMUM7WUFFRCxJQUFHLElBQUksQ0FBQyxRQUFRLElBQUksSUFBSSxFQUFFO2dCQUN4QixNQUFNLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUE7YUFDaEM7WUFFRCxJQUFJLElBQUksQ0FBQyxnQkFBZ0IsSUFBSSxJQUFJLEVBQUU7Z0JBQ2pDLE1BQU0sQ0FBQyxnQkFBZ0IsR0FBRyxJQUFJLENBQUMsZ0JBQWdCLENBQUE7YUFDaEQ7WUFFRCxJQUFJLENBQUMsV0FBVyxHQUFHLElBQUksa0JBQWtCLENBQUMsTUFBTSxDQUFDLENBQUE7UUFFbkQsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQ1gsQ0FBQzsrR0F2SVUsb0JBQW9CO21HQUFwQixvQkFBb0I7OzRGQUFwQixvQkFBb0I7a0JBSGhDLFNBQVM7bUJBQUM7b0JBQ1QsUUFBUSxFQUFFLHdCQUF3QjtpQkFDbkM7OEhBU1UsUUFBUTtzQkFBaEIsS0FBSztnQkFNRyxTQUFTO3NCQUFqQixLQUFLO2dCQVFHLGFBQWE7c0JBQXJCLEtBQUs7Z0JBTUcsYUFBYTtzQkFBckIsS0FBSztnQkFPRyxlQUFlO3NCQUF2QixLQUFLO2dCQU9HLGNBQWM7c0JBQXRCLEtBQUs7Z0JBVUcsZUFBZTtzQkFBdkIsS0FBSztnQkFJRyxnQkFBZ0I7c0JBQXhCLEtBQUs7Z0JBSUcsaUJBQWlCO3NCQUF6QixLQUFLO2dCQUtHLGVBQWU7c0JBQXZCLEtBQUs7Z0JBSUcsYUFBYTtzQkFBckIsS0FBSztnQkFLRyxRQUFRO3NCQUFoQixLQUFLO2dCQU1HLGdCQUFnQjtzQkFBeEIsS0FBSyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7XG4gIERhdGFHZW5lcmF0b3JGdW5jdGlvbixcbiAgREVGQVVMVCwgR3JvdXAsIE5vZGUsIEdyb3VwSWRlbnRpZmllckZ1bmN0aW9uLCBQb2ludFhZLCBTaXplLFxuICBTdXJmYWNlLFxuICBTdXJmYWNlRHJvcE1hbmFnZXIsXG4gIFN1cmZhY2VEcm9wTWFuYWdlck9wdGlvbnMsIFR5cGVHZW5lcmF0b3JGdW5jdGlvbiwgVmVydGV4LCBPblZlcnRleEFkZGVkQ2FsbGJhY2ssIENhbnZhc0Ryb3BGaWx0ZXJcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7RGlyZWN0aXZlLCBFbGVtZW50UmVmLCBJbnB1dH0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtqc1BsdW1iU2VydmljZX0gZnJvbSBcIi4vanNwbHVtYnRvb2xraXQtc2VydmljZVwiXG5pbXBvcnQge0RFRkFVTFRfQU5HVUxBUl9TVVJGQUNFX0lEfSBmcm9tIFwiLi9jb21tb25cIlxuXG5cblxuLyoqXG4gKiBUaGlzIGRpcmVjdGl2ZSBwcm92aWRlcyBhIG1lYW5zIGZvciB5b3UgdG8gY29uZmlndXJlIHRoZSBhYmlsaXR5IHRvIGRyYWcvZHJvcCBub2RlcyBhbmQgZ3JvdXBzIGZyb20gc29tZSBwYXJ0IG9mIHlvdXIgVUlcbiAqIGludG8gdGhlIGNhbnZhcy5cbiAqIEBncm91cCBDb21wb25lbnRzXG4gKi9cbkBEaXJlY3RpdmUoe1xuICBzZWxlY3RvcjogXCJbanNwbHVtYi1zdXJmYWNlLWRyb3BdXCJcbn0pXG5leHBvcnQgY2xhc3MgU3VyZmFjZURyb3BDb21wb25lbnQ8VD4gICAge1xuICBjb25zdHJ1Y3Rvcihwcml2YXRlIGVsOkVsZW1lbnRSZWYsIHByaXZhdGUgJGpzcGx1bWI6anNQbHVtYlNlcnZpY2UpIHt9XG5cbiAgLyoqXG4gICAqIENTUzMgc2VsZWN0b3IgaWRlbnRpZnlpbmcgdGhlIGNoaWxkIGVsZW1lbnRzIG9mIHRoZSB0aGUgZWxlbWVudCBvbiB3aGljaCB0aGlzIGRpcmVjdGl2ZSB3YXMgZGVjbGFyZWQgdGhhdFxuICAgKiBhY3QgYXMgZHJhZyBzb3VyY2VzLiBPcHRpb25hbDsgaWYgb21pdHRlZCBKc1BsdW1iIHdpbGwgdXNlIHtAbGluayBERUZBVUxUX1BBTEVUVEVfU0VMRUNUT1J9LlxuICAgKiBAcHVibGljXG4gICAqL1xuICBASW5wdXQoKSBzZWxlY3Rvcj86c3RyaW5nXG5cbiAgLyoqXG4gICAqIElEIG9mIHRoZSBzdXJmYWNlIHRvIGF0dGFjaCB0by4gT25seSByZXF1aXJlZCBpZiB5b3UgaGF2ZSBtb3JlIHRoYW4gb25lIHN1cmZhY2UgaW4geW91ciBVSS5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgc3VyZmFjZUlkPzpzdHJpbmcgPSBERUZBVUxUX0FOR1VMQVJfU1VSRkFDRV9JRFxuXG4gIC8qKlxuICAgKiBGdW5jdGlvbiB0byB1c2UgdG8gZ2VuZXJhdGUgYW4gaW5pdGlhbCBwYXlsb2FkIHdoZW4gdGhlIHVzZXIgc3RhcnRzIHRvIGRyYWcgc29tZXRoaW5nIGZyb20gdGhpcyBjb21wb25lbnQuIE9wdGlvbmFsLFxuICAgKiBhbmQgaWYgb21pdHRlZCBKc1BsdW1iIHdpbGwgdXNlIGEgZGVmYXVsdCBkYXRhIGdlbmVyYXRvciB0aGF0IGV4dHJhY3RzIGRhdGEgdmFsdWVzIGZyb20gYW55IGBkYXRhLWp0ay0qKipgIGF0dHJpYnV0ZVxuICAgKiBvbiB0aGUgZWxlbWVudCBiZWluZyBkcmFnZ2VkLlxuICAgKiBAcHVibGljXG4gICAqL1xuICBASW5wdXQoKSBkYXRhR2VuZXJhdG9yPzpEYXRhR2VuZXJhdG9yRnVuY3Rpb248VD5cblxuICAvKipcbiAgICogT3B0aW9uYWwgZnVuY3Rpb24gdG8gdXNlIHRvIGRldGVybWluZSB0aGUgdHlwZSBvZiBvYmplY3QgdGhhdCBhIHVzZXIgaGFzIGp1c3Qgc3RhcnRlZCBkcmFnZ2luZ1xuICAgKiBAcHVibGljXG4gICAqL1xuICBASW5wdXQoKSB0eXBlR2VuZXJhdG9yPzpUeXBlR2VuZXJhdG9yRnVuY3Rpb248VD5cblxuICAvKipcbiAgICogT3B0aW9uYWwgZnVuY3Rpb24gdG8gdXNlIHRvIGRldGVybWluZSBpZiB0aGUgb2JqZWN0IHRoYXQgaXMgYmVpbmcgZHJhZ2dlZCByZXByZXNlbnRzIGEgZ3JvdXAuIElmIHRoaXMgZnVuY3Rpb24gaXMgcHJlc2VudCwgYW5kXG4gICAqIHJldHVybnMgdHJ1ZSwgdGhlbiB0aGUgZHJhZyBvYmplY3QgaXMgY29uc2lkZXJlZCB0byBiZSBhIGdyb3VwLiBJbiBhbGwgb3RoZXIgY2FzZXMgdGhlIGRyYWcgb2JqZWN0IGlzIGNvbnNpZGVyZWQgdG9cbiAgICogYmUgYSBub2RlLlxuICAgKi9cbiAgQElucHV0KCkgZ3JvdXBJZGVudGlmaWVyOkdyb3VwSWRlbnRpZmllckZ1bmN0aW9uPFQ+XG5cbiAgLyoqXG4gICAqIE9wdGlvbmFsIGV4dHJhIHNlbGVjdG9yIHRvIHVzZSB3aGVuIGRyYWdnaW5nIHRvIGlkZW50aWZ5IHBhcnRzIG9mIHRoZSBzdXJmYWNlJ3MgY2FudmFzIHRoYXQgc2hvdWxkIGJlIGNvbnNpZGVyZWRcbiAgICogd2hpdGVzcGFjZS4gSWYgeW91IHVzZSBhIGRlY29yYXRvciwgZm9yIGluc3RhbmNlLCBvciBoYXZlIG90aGVyd2lzZSBwb3NpdGlvbmVkIGVsZW1lbnRzIG9uIHlvdXIgY2FudmFzLCB0aGVzZSBlbGVtZW50c1xuICAgKiB3aWxsIG5vdCBieSBkZWZhdWx0IGJlIGNvbnNpZGVyZWQgd2hpdGVzcGFjZS5cbiAgICovXG4gIEBJbnB1dCgpIGNhbnZhc1NlbGVjdG9yOnN0cmluZ1xuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIGRyb3BNYW5hZ2VyOlN1cmZhY2VEcm9wTWFuYWdlcjxUPlxuXG4gIC8qKlxuICAgKiBEZWZhdWx0cyB0byB0cnVlLiBBbGxvd3MgaXRlbXMgdG8gYmUgZHJvcHBlZCBvbnRvIGVkZ2VzIGluIHRoZSBjYW52YXMuXG4gICAqL1xuICBASW5wdXQoKSBhbGxvd0Ryb3BPbkVkZ2U6c3RyaW5nXG4gIC8qKlxuICAgKiBEZWZhdWx0cyB0byB0cnVlLiBBbGxvd3MgaXRlbXMgdG8gYmUgZHJvcHBlZCBvbnRvIGdyb3VwcyBpbiB0aGUgY2FudmFzLlxuICAgKi9cbiAgQElucHV0KCkgYWxsb3dEcm9wT25Hcm91cDpzdHJpbmdcbiAgLyoqXG4gICAqIERlZmF1bHRzIHRvIHRydWUuIEFsbG93cyBpdGVtcyB0byBiZSBkcm9wcGVkIG9udG8gd2hpdGVzcGFjZS5cbiAgICovXG4gIEBJbnB1dCgpIGFsbG93RHJvcE9uQ2FudmFzOnN0cmluZ1xuICAvKipcbiAgICogRGVmYXVsdHMgdG8gZmFsc2UuIEFsbG93cyBpdGVtcyB0byBiZSBkcm9wcGVkIG9udG8gbm9kZXMgaW4gdGhlIGNhbnZhcy4gSWYgdGhpcyBpcyB0cnVlIGFuZCBhbiBlbGVtZW50IGlzIGRyb3BwZWQgb250byBhIG5vZGUsIHRoZVxuICAgKiByZXN1bHQgaXMgdGhlIHNhbWUgYXMgaWYgdGhlIGVsZW1lbnQgaGFzIGJlZW4gZHJvcHBlZCBvbnRvIHdoaXRlc3BhY2UuXG4gICAqL1xuICBASW5wdXQoKSBhbGxvd0Ryb3BPbk5vZGU6c3RyaW5nXG4gIC8qKlxuICAgKiBPcHRpb25hbCBjYWxsYmFjayBmb3Igd2hlbiBhIG5ldyB2ZXJ0ZXggaGFzIGJlZW4gYWRkZWQgdmlhIHRoaXMgY29tcG9uZW50LlxuICAgKi9cbiAgQElucHV0KCkgb25WZXJ0ZXhBZGRlZD86T25WZXJ0ZXhBZGRlZENhbGxiYWNrXG5cbiAgLyoqXG4gICAqIE9wdGlvbmFsIHNpemUgdG8gdXNlIGZvciBkcmFnZ2VkIGVsZW1lbnRzLlxuICAgKi9cbiAgQElucHV0KCkgZHJhZ1NpemU/OlNpemVcblxuICAvKipcbiAgICogT3B0aW9uYWwgZmlsdGVyIHRvIHRlc3QgaWYgb2JqZWN0cyBtYXkgYmUgZHJvcHBlZCBvbiB0aGUgY2FudmFzLiBUaGlzIG1ldGhvZCBpcyBpbnZva2VkIGF0IHRoZVxuICAgKiBzdGFydCBvZiBhIGRyYWcgYW5kIGlzIHBhc3NlZCB0aGUgY2FuZGlkYXRlIGRyYWcgb2JqZWN0J3MgZGF0YS5cbiAgICovXG4gIEBJbnB1dCgpIGNhbnZhc0Ryb3BGaWx0ZXI/OkNhbnZhc0Ryb3BGaWx0ZXI8VD5cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBuZ0FmdGVyVmlld0luaXQoKSB7XG5cbiAgICBpZiAoIXRoaXMuc3VyZmFjZUlkKSB0aHJvdyBuZXcgRXJyb3IoXCJqc3BsdW1iLXN1cmZhY2UtZHJvcDogc3VyZmFjZUlkIGF0dHJpYnV0ZSBub3Qgc2V0LlwiKVxuXG4gICAgdGhpcy4kanNwbHVtYi5nZXRTdXJmYWNlKHRoaXMuc3VyZmFjZUlkLCAoc3VyZmFjZTpTdXJmYWNlKSA9PiB7XG5cbiAgICAgIGxldCBzZWxmID0gdGhpcztcblxuICAgICAgbGV0IHBhcmFtczpTdXJmYWNlRHJvcE1hbmFnZXJPcHRpb25zPFQ+ID0ge1xuXG4gICAgICAgIHNvdXJjZTpzZWxmLmVsLm5hdGl2ZUVsZW1lbnQsXG4gICAgICAgIHNlbGVjdG9yOnNlbGYuc2VsZWN0b3IsXG4gICAgICAgIGNhbnZhc1NlbGVjdG9yOnNlbGYuY2FudmFzU2VsZWN0b3IgfHwgXCJcIixcblxuICAgICAgICBzdXJmYWNlOnN1cmZhY2UsXG5cbiAgICAgICAgYWxsb3dEcm9wT25FZGdlOnRoaXMuYWxsb3dEcm9wT25FZGdlICE9PSBcImZhbHNlXCIsXG4gICAgICAgIGFsbG93RHJvcE9uQ2FudmFzOnRoaXMuYWxsb3dEcm9wT25DYW52YXMgIT09IFwiZmFsc2VcIixcbiAgICAgICAgYWxsb3dEcm9wT25Hcm91cDp0aGlzLmFsbG93RHJvcE9uR3JvdXAgIT09IFwiZmFsc2VcIixcbiAgICAgICAgYWxsb3dEcm9wT25Ob2RlOnRoaXMuYWxsb3dEcm9wT25Ob2RlID09PSBcInRydWVcIlxuXG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLmRhdGFHZW5lcmF0b3IgIT0gbnVsbCkge1xuICAgICAgICBwYXJhbXMuZGF0YUdlbmVyYXRvciA9IHRoaXMuZGF0YUdlbmVyYXRvclxuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy50eXBlR2VuZXJhdG9yICE9IG51bGwpIHtcbiAgICAgICAgcGFyYW1zLnR5cGVHZW5lcmF0b3IgPSB0aGlzLnR5cGVHZW5lcmF0b3JcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuZ3JvdXBJZGVudGlmaWVyICE9IG51bGwpIHtcbiAgICAgICAgcGFyYW1zLmdyb3VwSWRlbnRpZmllciA9IHRoaXMuZ3JvdXBJZGVudGlmaWVyXG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLm9uVmVydGV4QWRkZWQgIT0gbnVsbCkge1xuICAgICAgICBwYXJhbXMub25WZXJ0ZXhBZGRlZCA9IHRoaXMub25WZXJ0ZXhBZGRlZFxuICAgICAgfVxuXG4gICAgICBpZih0aGlzLmRyYWdTaXplICE9IG51bGwpIHtcbiAgICAgICAgcGFyYW1zLmRyYWdTaXplID0gdGhpcy5kcmFnU2l6ZVxuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5jYW52YXNEcm9wRmlsdGVyICE9IG51bGwpIHtcbiAgICAgICAgcGFyYW1zLmNhbnZhc0Ryb3BGaWx0ZXIgPSB0aGlzLmNhbnZhc0Ryb3BGaWx0ZXJcbiAgICAgIH1cblxuICAgICAgdGhpcy5kcm9wTWFuYWdlciA9IG5ldyBTdXJmYWNlRHJvcE1hbmFnZXIocGFyYW1zKVxuXG4gICAgfSwgbnVsbCk7XG4gIH1cbn1cbiJdfQ==
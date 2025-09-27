import { Component, Input, Output, EventEmitter } from "@angular/core";
import { EdgeTypePicker } from "@jsplumbtoolkit/browser-ui";
import * as i0 from "@angular/core";
/**
 * A helper component that wraps an `EdgeTypePicker` from the `browser-ui` package.
 * @group Components
 */
export class EdgeTypePickerComponent {
    constructor(el) {
        this.el = el;
        /**
         * Fires an event when the user selects a new style via mouse click.
         */
        this.changeEvent = new EventEmitter();
    }
    ngAfterViewInit() {
        this.inspector.onChange(() => {
            this.edgeTypePicker.select(this.inspector.getValue(this.propertyName));
        });
        const current = this.inspector.getValue(this.propertyName) || '';
        this.edgeTypePicker = new EdgeTypePicker(this.inspector.toolkit, this.el.nativeElement, this.edgeMappings, current, (v) => {
            this.inspector.setValue(this.propertyName, v);
            this.changeEvent.emit(v);
        });
        this.edgeTypePicker.render(this.propertyName);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: EdgeTypePickerComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: EdgeTypePickerComponent, selector: "jtk-edge-type", inputs: { inspector: "inspector", propertyName: "propertyName", edgeMappings: "edgeMappings" }, outputs: { changeEvent: "changeEvent" }, ngImport: i0, template: "<div></div>", isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: EdgeTypePickerComponent, decorators: [{
            type: Component,
            args: [{
                    selector: "jtk-edge-type",
                    template: "<div></div>"
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { inspector: [{
                type: Input
            }], propertyName: [{
                type: Input
            }], edgeMappings: [{
                type: Input
            }], changeEvent: [{
                type: Output
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRnZS50eXBlLnBpY2tlci5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9lZGdlLnR5cGUucGlja2VyLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQWdCLFNBQVMsRUFBYyxLQUFLLEVBQUUsTUFBTSxFQUFFLFlBQVksRUFBQyxNQUFNLGVBQWUsQ0FBQTtBQUMvRixPQUFPLEVBQUUsY0FBYyxFQUFtQyxNQUFNLDRCQUE0QixDQUFBOztBQUU1Rjs7O0dBR0c7QUFLSCxNQUFNLE9BQU8sdUJBQXVCO0lBc0JoQyxZQUFvQixFQUFhO1FBQWIsT0FBRSxHQUFGLEVBQUUsQ0FBVztRQVBqQzs7V0FFRztRQUNPLGdCQUFXLEdBQUcsSUFBSSxZQUFZLEVBQVUsQ0FBQTtJQUliLENBQUM7SUFFdEMsZUFBZTtRQUVYLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLEdBQUcsRUFBRTtZQUN6QixJQUFJLENBQUMsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQTtRQUMxRSxDQUFDLENBQUMsQ0FBQTtRQUVGLE1BQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxFQUFFLENBQUE7UUFDaEUsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLGNBQWMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLE9BQU8sRUFBRSxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWEsRUFBRSxJQUFJLENBQUMsWUFBWSxFQUFFLE9BQU8sRUFBRSxDQUFDLENBQVEsRUFBRSxFQUFFO1lBQzdILElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLENBQUE7WUFDN0MsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUE7UUFDNUIsQ0FBQyxDQUFDLENBQUE7UUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUE7SUFFakQsQ0FBQzsrR0FyQ1EsdUJBQXVCO21HQUF2Qix1QkFBdUIsOExBRnZCLGFBQWE7OzRGQUViLHVCQUF1QjtrQkFKbkMsU0FBUzttQkFBQztvQkFDUCxRQUFRLEVBQUMsZUFBZTtvQkFDeEIsUUFBUSxFQUFDLGFBQWE7aUJBQ3pCO2lHQU1ZLFNBQVM7c0JBQWpCLEtBQUs7Z0JBSUcsWUFBWTtzQkFBcEIsS0FBSztnQkFJRyxZQUFZO3NCQUFwQixLQUFLO2dCQUtJLFdBQVc7c0JBQXBCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJcbmltcG9ydCB7QWZ0ZXJWaWV3SW5pdCwgQ29tcG9uZW50LCBFbGVtZW50UmVmLCBJbnB1dCwgT3V0cHV0LCBFdmVudEVtaXR0ZXJ9IGZyb20gXCJAYW5ndWxhci9jb3JlXCJcbmltcG9ydCB7IEVkZ2VUeXBlUGlja2VyLCBFZGdlUHJvcGVydHlNYXBwaW5ncywgSW5zcGVjdG9yIH0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcblxuLyoqXG4gKiBBIGhlbHBlciBjb21wb25lbnQgdGhhdCB3cmFwcyBhbiBgRWRnZVR5cGVQaWNrZXJgIGZyb20gdGhlIGBicm93c2VyLXVpYCBwYWNrYWdlLlxuICogQGdyb3VwIENvbXBvbmVudHNcbiAqL1xuQENvbXBvbmVudCh7XG4gICAgc2VsZWN0b3I6XCJqdGstZWRnZS10eXBlXCIsXG4gICAgdGVtcGxhdGU6XCI8ZGl2PjwvZGl2PlwiXG59KVxuZXhwb3J0IGNsYXNzIEVkZ2VUeXBlUGlja2VyQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XG5cbiAgICAvKipcbiAgICAgKiBBc3NvY2lhdGVkIGluc3BlY3Rvci4gUmVxdWlyZWQuXG4gICAgICovXG4gICAgQElucHV0KCkgaW5zcGVjdG9yOkluc3BlY3RvclxuICAgIC8qKlxuICAgICAqIFRoZSBuYW1lIG9mIHRoZSBwcm9wZXJ0eSB0aGF0IG1hcHMgdGhlIGVkZ2UgdHlwZS5cbiAgICAgKi9cbiAgICBASW5wdXQoKSBwcm9wZXJ0eU5hbWU6c3RyaW5nXG4gICAgLyoqXG4gICAgICogU2V0IG9mIGVkZ2UgcHJvcGVydHkgbWFwcGluZ3MgdG8gcmVuZGVyIGFuZCBhbGxvdyB0aGUgdXNlciB0byBzZWxlY3QgZnJvbS5cbiAgICAgKi9cbiAgICBASW5wdXQoKSBlZGdlTWFwcGluZ3M6RWRnZVByb3BlcnR5TWFwcGluZ3NcblxuICAgIC8qKlxuICAgICAqIEZpcmVzIGFuIGV2ZW50IHdoZW4gdGhlIHVzZXIgc2VsZWN0cyBhIG5ldyBzdHlsZSB2aWEgbW91c2UgY2xpY2suXG4gICAgICovXG4gICAgQE91dHB1dCgpIGNoYW5nZUV2ZW50ID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KClcblxuICAgIHByaXZhdGUgZWRnZVR5cGVQaWNrZXI6RWRnZVR5cGVQaWNrZXJcblxuICAgIGNvbnN0cnVjdG9yKHByaXZhdGUgZWw6RWxlbWVudFJlZikgeyB9XG5cbiAgICBuZ0FmdGVyVmlld0luaXQoKSB7XG5cbiAgICAgICAgdGhpcy5pbnNwZWN0b3Iub25DaGFuZ2UoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5lZGdlVHlwZVBpY2tlci5zZWxlY3QodGhpcy5pbnNwZWN0b3IuZ2V0VmFsdWUodGhpcy5wcm9wZXJ0eU5hbWUpKVxuICAgICAgICB9KVxuXG4gICAgICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLmluc3BlY3Rvci5nZXRWYWx1ZSh0aGlzLnByb3BlcnR5TmFtZSkgfHwgJydcbiAgICAgICAgdGhpcy5lZGdlVHlwZVBpY2tlciA9IG5ldyBFZGdlVHlwZVBpY2tlcih0aGlzLmluc3BlY3Rvci50b29sa2l0LCB0aGlzLmVsLm5hdGl2ZUVsZW1lbnQsIHRoaXMuZWRnZU1hcHBpbmdzLCBjdXJyZW50LCAodjpzdHJpbmcpID0+IHtcbiAgICAgICAgICAgIHRoaXMuaW5zcGVjdG9yLnNldFZhbHVlKHRoaXMucHJvcGVydHlOYW1lLCB2KVxuICAgICAgICAgICAgdGhpcy5jaGFuZ2VFdmVudC5lbWl0KHYpXG4gICAgICAgIH0pXG4gICAgICAgIHRoaXMuZWRnZVR5cGVQaWNrZXIucmVuZGVyKHRoaXMucHJvcGVydHlOYW1lKVxuXG4gICAgfVxufVxuIl19
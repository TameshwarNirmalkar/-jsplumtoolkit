import { ChangeDetectorRef, ElementRef, Input, inject, Directive } from "@angular/core";
import { Inspector } from "@jsplumbtoolkit/browser-ui";
import { DEFAULT_ANGULAR_SURFACE_ID } from "./common";
import { jsPlumbService } from "./jsplumbtoolkit-service";
import * as i0 from "@angular/core";
/**
 * Base inspector component. You can extend this class and just use the `currentObj` and/or `currentType` members in your template for a simple
 * setup, or your subclass can manage its own more complicated state. This class will invoke `reset()` when there is
 * no selected object, and `refresh` when an object is selected.
 * @group Components
 */
export class InspectorComponent {
    constructor() {
        /**
         * By default, this is the `type` of the current object. You can override `refresh` to implement more
         * sophisticated scenarios.
         */
        this.currentType = '';
        /**
         * The `objectType` of the current object - `Group`, `Node`, `Edge` or `Port`
         */
        this.currentObjectType = '';
        /**
         * ID of the Surface to attach to. Uses the default surface ID if you do not provide one.
         */
        this.surfaceId = DEFAULT_ANGULAR_SURFACE_ID;
        /**
         * @internal
         */
        this.changeDetector = inject(ChangeDetectorRef);
        /**
         * @internal
         */
        this.$jsplumb = inject(jsPlumbService);
        /**
         * The DOM element representing this component.
         * @internal
         */
        this.el = inject(ElementRef);
    }
    /**
     * @internal
     */
    ngAfterViewInit() {
        this.$jsplumb.getSurface(this.surfaceId, (surface) => {
            this.surface = surface;
            this.inspector = new Inspector({
                container: this.el.nativeElement,
                showCloseButton: this.showCloseButton,
                surface,
                renderEmptyContainer: () => {
                    this.reset();
                    this.changeDetector.detectChanges();
                },
                refresh: (obj, cb) => {
                    this.currentObj = obj;
                    this.refresh(obj);
                    setTimeout(cb, 0);
                    this.changeDetector.detectChanges();
                },
                afterUpdate: () => this.afterUpdate(surface)
            });
        });
    }
    /**
     * The base implementation of this method sets the current object type from `objectType`, and it also sets the current
     * type to be the `type` of obj. You can override this
     * method to implement more sophisticated scenarios.
     * @param obj
     */
    refresh(obj) {
        this.currentType = obj.data.type;
        this.currentObjectType = obj.objectType;
    }
    /**
     * The base implementation of this method sets the current type to be an empty string. You can override this
     * method to implement more sophisticated scenarios.
     */
    reset() {
        this.currentType = '';
    }
    /**
     * Invoked after an inspector update. You can override this method to update your UI if you need to.
     * @param surface
     */
    afterUpdate(surface) { }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: InspectorComponent, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: InspectorComponent, inputs: { surfaceId: "surfaceId", showCloseButton: "showCloseButton" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: InspectorComponent, decorators: [{
            type: Directive
        }], propDecorators: { surfaceId: [{
                type: Input
            }], showCloseButton: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5zcGVjdG9yLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2luc3BlY3Rvci5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUNMLGlCQUFpQixFQUNqQixVQUFVLEVBQ1YsS0FBSyxFQUNMLE1BQU0sRUFBRSxTQUFTLEVBQ2xCLE1BQU0sZUFBZSxDQUFBO0FBQ3RCLE9BQU8sRUFBQyxTQUFTLEVBQWdCLE1BQU0sNEJBQTRCLENBQUE7QUFDbkUsT0FBTyxFQUFDLDBCQUEwQixFQUFDLE1BQU0sVUFBVSxDQUFBO0FBQ25ELE9BQU8sRUFBQyxjQUFjLEVBQUMsTUFBTSwwQkFBMEIsQ0FBQTs7QUFFdkQ7Ozs7O0dBS0c7QUFFSCxNQUFNLE9BQU8sa0JBQWtCO0lBRC9CO1FBUUU7OztXQUdHO1FBQ0gsZ0JBQVcsR0FBRyxFQUFFLENBQUM7UUFFakI7O1dBRUc7UUFDSCxzQkFBaUIsR0FBRyxFQUFFLENBQUE7UUFHdEI7O1dBRUc7UUFDTSxjQUFTLEdBQVUsMEJBQTBCLENBQUE7UUFZdEQ7O1dBRUc7UUFDSCxtQkFBYyxHQUFHLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxDQUFBO1FBRTFDOztXQUVHO1FBQ0gsYUFBUSxHQUFHLE1BQU0sQ0FBQyxjQUFjLENBQUMsQ0FBQTtRQUVqQzs7O1dBR0c7UUFDSCxPQUFFLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxDQUFBO0tBdUR4QjtJQW5EQzs7T0FFRztJQUNILGVBQWU7UUFDYixJQUFJLENBQUMsUUFBUSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsT0FBTyxFQUFFLEVBQUU7WUFDbkQsSUFBSSxDQUFDLE9BQU8sR0FBRyxPQUFPLENBQUE7WUFDdEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLFNBQVMsQ0FBQztnQkFDN0IsU0FBUyxFQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsYUFBYTtnQkFDL0IsZUFBZSxFQUFDLElBQUksQ0FBQyxlQUFlO2dCQUNwQyxPQUFPO2dCQUNQLG9CQUFvQixFQUFDLEdBQUcsRUFBRTtvQkFDeEIsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFBO29CQUNaLElBQUksQ0FBQyxjQUFjLENBQUMsYUFBYSxFQUFFLENBQUE7Z0JBQ3JDLENBQUM7Z0JBQ0QsT0FBTyxFQUFDLENBQUMsR0FBUSxFQUFFLEVBQWEsRUFBRSxFQUFFO29CQUNsQyxJQUFJLENBQUMsVUFBVSxHQUFHLEdBQVEsQ0FBQTtvQkFDMUIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsQ0FBQTtvQkFDakIsVUFBVSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQTtvQkFDakIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxhQUFhLEVBQUUsQ0FBQTtnQkFDckMsQ0FBQztnQkFDRCxXQUFXLEVBQUMsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxPQUFPLENBQUM7YUFDNUMsQ0FBQyxDQUFBO1FBQ0osQ0FBQyxDQUFDLENBQUE7SUFDSixDQUFDO0lBRUQ7Ozs7O09BS0c7SUFDSCxPQUFPLENBQUMsR0FBUTtRQUNkLElBQUksQ0FBQyxXQUFXLEdBQUcsR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUE7UUFDaEMsSUFBSSxDQUFDLGlCQUFpQixHQUFHLEdBQUcsQ0FBQyxVQUFVLENBQUE7SUFDekMsQ0FBQztJQUVEOzs7T0FHRztJQUNILEtBQUs7UUFDSCxJQUFJLENBQUMsV0FBVyxHQUFHLEVBQUUsQ0FBQTtJQUN2QixDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsV0FBVyxDQUFDLE9BQWUsSUFBRyxDQUFDOytHQXBHcEIsa0JBQWtCO21HQUFsQixrQkFBa0I7OzRGQUFsQixrQkFBa0I7a0JBRDlCLFNBQVM7OEJBdUJDLFNBQVM7c0JBQWpCLEtBQUs7Z0JBS0csZUFBZTtzQkFBdkIsS0FBSyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7XG4gIENoYW5nZURldGVjdG9yUmVmLFxuICBFbGVtZW50UmVmLFxuICBJbnB1dCxcbiAgaW5qZWN0LCBEaXJlY3RpdmVcbn0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtJbnNwZWN0b3IsIEJhc2UsIFN1cmZhY2V9IGZyb20gXCJAanNwbHVtYnRvb2xraXQvYnJvd3Nlci11aVwiXG5pbXBvcnQge0RFRkFVTFRfQU5HVUxBUl9TVVJGQUNFX0lEfSBmcm9tIFwiLi9jb21tb25cIlxuaW1wb3J0IHtqc1BsdW1iU2VydmljZX0gZnJvbSBcIi4vanNwbHVtYnRvb2xraXQtc2VydmljZVwiXG5cbi8qKlxuICogQmFzZSBpbnNwZWN0b3IgY29tcG9uZW50LiBZb3UgY2FuIGV4dGVuZCB0aGlzIGNsYXNzIGFuZCBqdXN0IHVzZSB0aGUgYGN1cnJlbnRPYmpgIGFuZC9vciBgY3VycmVudFR5cGVgIG1lbWJlcnMgaW4geW91ciB0ZW1wbGF0ZSBmb3IgYSBzaW1wbGVcbiAqIHNldHVwLCBvciB5b3VyIHN1YmNsYXNzIGNhbiBtYW5hZ2UgaXRzIG93biBtb3JlIGNvbXBsaWNhdGVkIHN0YXRlLiBUaGlzIGNsYXNzIHdpbGwgaW52b2tlIGByZXNldCgpYCB3aGVuIHRoZXJlIGlzXG4gKiBubyBzZWxlY3RlZCBvYmplY3QsIGFuZCBgcmVmcmVzaGAgd2hlbiBhbiBvYmplY3QgaXMgc2VsZWN0ZWQuXG4gKiBAZ3JvdXAgQ29tcG9uZW50c1xuICovXG5ARGlyZWN0aXZlKClcbmV4cG9ydCBjbGFzcyBJbnNwZWN0b3JDb21wb25lbnQ8VCBleHRlbmRzIEJhc2U9QmFzZT4ge1xuXG4gIC8qKlxuICAgKiBUaGUgb2JqZWN0IHRoYXQgaXMgY3VycmVudGx5IGJlaW5nIGluc3BlY3RlZC5cbiAgICovXG4gIGN1cnJlbnRPYmo6VFxuXG4gIC8qKlxuICAgKiBCeSBkZWZhdWx0LCB0aGlzIGlzIHRoZSBgdHlwZWAgb2YgdGhlIGN1cnJlbnQgb2JqZWN0LiBZb3UgY2FuIG92ZXJyaWRlIGByZWZyZXNoYCB0byBpbXBsZW1lbnQgbW9yZVxuICAgKiBzb3BoaXN0aWNhdGVkIHNjZW5hcmlvcy5cbiAgICovXG4gIGN1cnJlbnRUeXBlID0gJyc7XG5cbiAgLyoqXG4gICAqIFRoZSBgb2JqZWN0VHlwZWAgb2YgdGhlIGN1cnJlbnQgb2JqZWN0IC0gYEdyb3VwYCwgYE5vZGVgLCBgRWRnZWAgb3IgYFBvcnRgXG4gICAqL1xuICBjdXJyZW50T2JqZWN0VHlwZSA9ICcnXG5cblxuICAvKipcbiAgICogSUQgb2YgdGhlIFN1cmZhY2UgdG8gYXR0YWNoIHRvLiBVc2VzIHRoZSBkZWZhdWx0IHN1cmZhY2UgSUQgaWYgeW91IGRvIG5vdCBwcm92aWRlIG9uZS5cbiAgICovXG4gIEBJbnB1dCgpIHN1cmZhY2VJZDpzdHJpbmcgPSBERUZBVUxUX0FOR1VMQVJfU1VSRkFDRV9JRFxuXG4gIC8qKlxuICAgKiBXaGV0aGVyIG9yIG5vdCB0byBzaG93IGEgY2xvc2UgYnV0dG9uLiBEZWZhdWx0cyB0byBmYWxzZS5cbiAgICovXG4gIEBJbnB1dCgpIHNob3dDbG9zZUJ1dHRvbjpib29sZWFuXG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgaW5zcGVjdG9yITpJbnNwZWN0b3JcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBjaGFuZ2VEZXRlY3RvciA9IGluamVjdChDaGFuZ2VEZXRlY3RvclJlZilcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICAkanNwbHVtYiA9IGluamVjdChqc1BsdW1iU2VydmljZSlcblxuICAvKipcbiAgICogVGhlIERPTSBlbGVtZW50IHJlcHJlc2VudGluZyB0aGlzIGNvbXBvbmVudC5cbiAgICogQGludGVybmFsXG4gICAqL1xuICBlbCA9IGluamVjdChFbGVtZW50UmVmKVxuXG4gIHN1cmZhY2UhOlN1cmZhY2VcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBuZ0FmdGVyVmlld0luaXQoKTogdm9pZCB7XG4gICAgdGhpcy4kanNwbHVtYi5nZXRTdXJmYWNlKHRoaXMuc3VyZmFjZUlkLCAoc3VyZmFjZSkgPT4ge1xuICAgICAgdGhpcy5zdXJmYWNlID0gc3VyZmFjZVxuICAgICAgdGhpcy5pbnNwZWN0b3IgPSBuZXcgSW5zcGVjdG9yKHtcbiAgICAgICAgY29udGFpbmVyOnRoaXMuZWwubmF0aXZlRWxlbWVudCxcbiAgICAgICAgc2hvd0Nsb3NlQnV0dG9uOnRoaXMuc2hvd0Nsb3NlQnV0dG9uLFxuICAgICAgICBzdXJmYWNlLFxuICAgICAgICByZW5kZXJFbXB0eUNvbnRhaW5lcjooKSA9PiB7XG4gICAgICAgICAgdGhpcy5yZXNldCgpXG4gICAgICAgICAgdGhpcy5jaGFuZ2VEZXRlY3Rvci5kZXRlY3RDaGFuZ2VzKClcbiAgICAgICAgfSxcbiAgICAgICAgcmVmcmVzaDoob2JqOkJhc2UsIGNiOigpID0+IHZvaWQpID0+IHtcbiAgICAgICAgICB0aGlzLmN1cnJlbnRPYmogPSBvYmogYXMgVFxuICAgICAgICAgIHRoaXMucmVmcmVzaChvYmopXG4gICAgICAgICAgc2V0VGltZW91dChjYiwgMClcbiAgICAgICAgICB0aGlzLmNoYW5nZURldGVjdG9yLmRldGVjdENoYW5nZXMoKVxuICAgICAgICB9LFxuICAgICAgICBhZnRlclVwZGF0ZTooKSA9PiB0aGlzLmFmdGVyVXBkYXRlKHN1cmZhY2UpXG4gICAgICB9KVxuICAgIH0pXG4gIH1cblxuICAvKipcbiAgICogVGhlIGJhc2UgaW1wbGVtZW50YXRpb24gb2YgdGhpcyBtZXRob2Qgc2V0cyB0aGUgY3VycmVudCBvYmplY3QgdHlwZSBmcm9tIGBvYmplY3RUeXBlYCwgYW5kIGl0IGFsc28gc2V0cyB0aGUgY3VycmVudFxuICAgKiB0eXBlIHRvIGJlIHRoZSBgdHlwZWAgb2Ygb2JqLiBZb3UgY2FuIG92ZXJyaWRlIHRoaXNcbiAgICogbWV0aG9kIHRvIGltcGxlbWVudCBtb3JlIHNvcGhpc3RpY2F0ZWQgc2NlbmFyaW9zLlxuICAgKiBAcGFyYW0gb2JqXG4gICAqL1xuICByZWZyZXNoKG9iajpCYXNlKTp2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnRUeXBlID0gb2JqLmRhdGEudHlwZVxuICAgIHRoaXMuY3VycmVudE9iamVjdFR5cGUgPSBvYmoub2JqZWN0VHlwZVxuICB9XG5cbiAgLyoqXG4gICAqIFRoZSBiYXNlIGltcGxlbWVudGF0aW9uIG9mIHRoaXMgbWV0aG9kIHNldHMgdGhlIGN1cnJlbnQgdHlwZSB0byBiZSBhbiBlbXB0eSBzdHJpbmcuIFlvdSBjYW4gb3ZlcnJpZGUgdGhpc1xuICAgKiBtZXRob2QgdG8gaW1wbGVtZW50IG1vcmUgc29waGlzdGljYXRlZCBzY2VuYXJpb3MuXG4gICAqL1xuICByZXNldCgpOnZvaWQge1xuICAgIHRoaXMuY3VycmVudFR5cGUgPSAnJ1xuICB9XG5cbiAgLyoqXG4gICAqIEludm9rZWQgYWZ0ZXIgYW4gaW5zcGVjdG9yIHVwZGF0ZS4gWW91IGNhbiBvdmVycmlkZSB0aGlzIG1ldGhvZCB0byB1cGRhdGUgeW91ciBVSSBpZiB5b3UgbmVlZCB0by5cbiAgICogQHBhcmFtIHN1cmZhY2VcbiAgICovXG4gIGFmdGVyVXBkYXRlKHN1cmZhY2U6U3VyZmFjZSkge31cblxuXG59XG4iXX0=
import { ChangeDetectorRef, Directive, inject, Input } from "@angular/core";
import * as i0 from "@angular/core";
/**
 * The original base class for components used to render ports. You must extend this component if you use a component for rendering
 * ports and you are using a LegacyBaseNodeComponent. Your extension of this component needs to declare a constructor that takes an `ElementRef`. When you call the port
 * component you need to pass the port's backing data as `obj` and its parent node/group component as `parent`. Note that as of 6.60.0 this
 * component is deprecated and will not be available in 7.x. Use `BasePortComponent` now.
 * @group Deprecated
 * @deprecated
 */
export class LegacyBasePortComponent {
    /**
     * BasePortComponent requires an ElementRef to be passed in.
     * @public
     * @param el
     */
    constructor(el) {
        this.el = el;
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        el.nativeElement._jsPlumbNgComponent = this;
    }
    /**
     * Returns the Port backing this component.
     * @public
     */
    getPort() {
        return this.parent.getNode().getPort(this.parent.toolkit.getPortId(this.obj));
    }
    /**
     * Returns the ID of the port. This is the ID of the port on its node, not the unique id of the port
     * across the entire graph.
     * @public
     */
    getPortId() {
        return this.parent.toolkit.getPortId(this.obj);
    }
    /**
     * Updates the data for the port backing this component, redrawing the component.
     * @param data
     * @public
     */
    updatePort(data) {
        this.parent.toolkit.updatePort(this.getPort(), data);
    }
    /**
     * Removes the port backing this component from the data model and from the UI.
     * @public
     */
    removePort() {
        this.parent.toolkit.removePort(this.parent.getNode(), this.getPortId());
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBasePortComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: LegacyBasePortComponent, selector: "jtk-base-port", inputs: { parent: "parent", obj: "obj" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBasePortComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: 'jtk-base-port'
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { parent: [{
                type: Input
            }], obj: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGVnYWN5LWJhc2UtcG9ydC1jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9sZWdhY3ktYmFzZS1wb3J0LWNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFQSxPQUFPLEVBQUMsaUJBQWlCLEVBQUUsU0FBUyxFQUFjLE1BQU0sRUFBRSxLQUFLLEVBQUMsTUFBTSxlQUFlLENBQUE7O0FBR3JGOzs7Ozs7O0dBT0c7QUFJSCxNQUFNLE9BQU8sdUJBQXVCO0lBbUJoQzs7OztPQUlHO0lBQ0gsWUFBbUIsRUFBYTtRQUFiLE9BQUUsR0FBRixFQUFFLENBQVc7UUFWbEM7O1dBRUc7UUFDSCxzQkFBaUIsR0FBRyxNQUFNLENBQUMsaUJBQWlCLENBQUMsQ0FBQTtRQVF6QyxFQUFFLENBQUMsYUFBYSxDQUFDLG1CQUFtQixHQUFHLElBQUksQ0FBQTtJQUM3QyxDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsT0FBTztRQUNILE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFBO0lBQ2pGLENBQUM7SUFFRDs7OztPQUlHO0lBQ0gsU0FBUztRQUNMLE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQTtJQUNsRCxDQUFDO0lBRUQ7Ozs7T0FJRztJQUNILFVBQVUsQ0FBQyxJQUFlO1FBQ3RCLElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFFLEVBQUUsSUFBSSxDQUFDLENBQUE7SUFDeEQsQ0FBQztJQUVEOzs7T0FHRztJQUNILFVBQVU7UUFDTixJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLEVBQUUsRUFBRSxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBQTtJQUMzRSxDQUFDOytHQTVEUSx1QkFBdUI7bUdBQXZCLHVCQUF1Qjs7NEZBQXZCLHVCQUF1QjtrQkFIbkMsU0FBUzttQkFBQztvQkFDVCxRQUFRLEVBQUUsZUFBZTtpQkFDMUI7aUdBT1ksTUFBTTtzQkFBZCxLQUFLO2dCQU1HLEdBQUc7c0JBQVgsS0FBSyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7T2JqZWN0RGF0YSwgUG9ydH0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcblxuaW1wb3J0IHtDaGFuZ2VEZXRlY3RvclJlZiwgRGlyZWN0aXZlLCBFbGVtZW50UmVmLCBpbmplY3QsIElucHV0fSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge0xlZ2FjeUJhc2VOb2RlQ29tcG9uZW50fSBmcm9tIFwiLi9sZWdhY3ktYmFzZS1ub2RlLWNvbXBvbmVudFwiXG5cbi8qKlxuICogVGhlIG9yaWdpbmFsIGJhc2UgY2xhc3MgZm9yIGNvbXBvbmVudHMgdXNlZCB0byByZW5kZXIgcG9ydHMuIFlvdSBtdXN0IGV4dGVuZCB0aGlzIGNvbXBvbmVudCBpZiB5b3UgdXNlIGEgY29tcG9uZW50IGZvciByZW5kZXJpbmdcbiAqIHBvcnRzIGFuZCB5b3UgYXJlIHVzaW5nIGEgTGVnYWN5QmFzZU5vZGVDb21wb25lbnQuIFlvdXIgZXh0ZW5zaW9uIG9mIHRoaXMgY29tcG9uZW50IG5lZWRzIHRvIGRlY2xhcmUgYSBjb25zdHJ1Y3RvciB0aGF0IHRha2VzIGFuIGBFbGVtZW50UmVmYC4gV2hlbiB5b3UgY2FsbCB0aGUgcG9ydFxuICogY29tcG9uZW50IHlvdSBuZWVkIHRvIHBhc3MgdGhlIHBvcnQncyBiYWNraW5nIGRhdGEgYXMgYG9iamAgYW5kIGl0cyBwYXJlbnQgbm9kZS9ncm91cCBjb21wb25lbnQgYXMgYHBhcmVudGAuIE5vdGUgdGhhdCBhcyBvZiA2LjYwLjAgdGhpc1xuICogY29tcG9uZW50IGlzIGRlcHJlY2F0ZWQgYW5kIHdpbGwgbm90IGJlIGF2YWlsYWJsZSBpbiA3LnguIFVzZSBgQmFzZVBvcnRDb21wb25lbnRgIG5vdy5cbiAqIEBncm91cCBEZXByZWNhdGVkXG4gKiBAZGVwcmVjYXRlZFxuICovXG5ARGlyZWN0aXZlKHtcbiAgc2VsZWN0b3I6ICdqdGstYmFzZS1wb3J0J1xufSlcbmV4cG9ydCBjbGFzcyBMZWdhY3lCYXNlUG9ydENvbXBvbmVudCB7XG5cbiAgICAvKipcbiAgICAgKiBQYXJlbnQgbm9kZSAob3IgZ3JvdXApIGNvbXBvbmVudC4gUmVxdWlyZWQuXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIEBJbnB1dCgpIHBhcmVudDpMZWdhY3lCYXNlTm9kZUNvbXBvbmVudDtcblxuICAgIC8qKlxuICAgICAqIERhdGEgb2JqZWN0IGZvciB0aGUgcG9ydC4gUmVxdWlyZWQuXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIEBJbnB1dCgpIG9iajogT2JqZWN0RGF0YTtcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBjaGFuZ2VEZXRlY3RvclJlZiA9IGluamVjdChDaGFuZ2VEZXRlY3RvclJlZilcblxuICAgIC8qKlxuICAgICAqIEJhc2VQb3J0Q29tcG9uZW50IHJlcXVpcmVzIGFuIEVsZW1lbnRSZWYgdG8gYmUgcGFzc2VkIGluLlxuICAgICAqIEBwdWJsaWNcbiAgICAgKiBAcGFyYW0gZWxcbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihwdWJsaWMgZWw6RWxlbWVudFJlZikge1xuICAgICAgZWwubmF0aXZlRWxlbWVudC5fanNQbHVtYk5nQ29tcG9uZW50ID0gdGhpc1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFJldHVybnMgdGhlIFBvcnQgYmFja2luZyB0aGlzIGNvbXBvbmVudC5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgZ2V0UG9ydCgpOlBvcnQge1xuICAgICAgICByZXR1cm4gdGhpcy5wYXJlbnQuZ2V0Tm9kZSgpLmdldFBvcnQodGhpcy5wYXJlbnQudG9vbGtpdC5nZXRQb3J0SWQodGhpcy5vYmopKVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFJldHVybnMgdGhlIElEIG9mIHRoZSBwb3J0LiBUaGlzIGlzIHRoZSBJRCBvZiB0aGUgcG9ydCBvbiBpdHMgbm9kZSwgbm90IHRoZSB1bmlxdWUgaWQgb2YgdGhlIHBvcnRcbiAgICAgKiBhY3Jvc3MgdGhlIGVudGlyZSBncmFwaC5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgZ2V0UG9ydElkKCk6c3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucGFyZW50LnRvb2xraXQuZ2V0UG9ydElkKHRoaXMub2JqKVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFVwZGF0ZXMgdGhlIGRhdGEgZm9yIHRoZSBwb3J0IGJhY2tpbmcgdGhpcyBjb21wb25lbnQsIHJlZHJhd2luZyB0aGUgY29tcG9uZW50LlxuICAgICAqIEBwYXJhbSBkYXRhXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIHVwZGF0ZVBvcnQoZGF0YTpPYmplY3REYXRhKTp2b2lkIHtcbiAgICAgICAgdGhpcy5wYXJlbnQudG9vbGtpdC51cGRhdGVQb3J0KHRoaXMuZ2V0UG9ydCgpLCBkYXRhKVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFJlbW92ZXMgdGhlIHBvcnQgYmFja2luZyB0aGlzIGNvbXBvbmVudCBmcm9tIHRoZSBkYXRhIG1vZGVsIGFuZCBmcm9tIHRoZSBVSS5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgcmVtb3ZlUG9ydCgpOnZvaWQge1xuICAgICAgICB0aGlzLnBhcmVudC50b29sa2l0LnJlbW92ZVBvcnQodGhpcy5wYXJlbnQuZ2V0Tm9kZSgpLCB0aGlzLmdldFBvcnRJZCgpKVxuICAgIH1cbn1cbiJdfQ==
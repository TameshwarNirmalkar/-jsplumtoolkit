import { Injectable, Input, inject, ChangeDetectorRef } from "@angular/core";
import * as i0 from "@angular/core";
/**
 * The original base class for components that will be rendered as Nodes (or Groups). As of 6.60.0 this class is deprecated
 * and will not be available in 7.x.
 * @group Deprecated
 * @deprecated
 */
export class LegacyBaseNodeComponent {
    constructor() {
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
    }
    /**
     * Gets the node that this component represents.
     * @public
     */
    getNode() { return this.toolkit.getNode(this.toolkit.getNodeId(this.obj)); }
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type, data) {
        this.toolkit.addNewPort(this.getNode(), type, data);
    }
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     * @public
     */
    updateNode(data) {
        this.toolkit.updateNode(this.getNode(), data);
    }
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     * @public
     */
    removeNode() {
        this.toolkit.removeNode(this.getNode());
    }
    /**
     * @internal
     */
    ngOnDestroy() {
        delete this._el._jsPlumbNgComponent._el;
        delete this._el;
        delete this.toolkit;
        delete this.surface;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: LegacyBaseNodeComponent, decorators: [{
            type: Injectable
        }], propDecorators: { obj: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGVnYWN5LWJhc2Utbm9kZS1jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9sZWdhY3ktYmFzZS1ub2RlLWNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFTQSxPQUFPLEVBQUMsVUFBVSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsaUJBQWlCLEVBQUMsTUFBTSxlQUFlLENBQUE7O0FBRTFFOzs7OztHQUtHO0FBRUgsTUFBTSxPQUFnQix1QkFBdUI7SUFEN0M7UUFRRTs7V0FFRztRQUNELHNCQUFpQixHQUFHLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxDQUFBO0tBa0RoRDtJQTFDRzs7O09BR0c7SUFDSCxPQUFPLEtBQVUsT0FBTyxJQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFFakY7Ozs7O09BS0c7SUFDSCxVQUFVLENBQUMsSUFBVyxFQUFFLElBQWU7UUFDbkMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQTtJQUN2RCxDQUFDO0lBRUQ7Ozs7T0FJRztJQUNILFVBQVUsQ0FBQyxJQUFlO1FBQ3RCLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsRUFBRSxJQUFJLENBQUMsQ0FBQTtJQUNqRCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsVUFBVTtRQUNOLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFBO0lBQzNDLENBQUM7SUFFRDs7T0FFRztJQUNILFdBQVc7UUFDUCxPQUFRLElBQUksQ0FBQyxHQUFXLENBQUMsbUJBQW1CLENBQUMsR0FBRyxDQUFDO1FBQ2pELE9BQU8sSUFBSSxDQUFDLEdBQUcsQ0FBQztRQUNoQixPQUFPLElBQUksQ0FBQyxPQUFPLENBQUM7UUFDcEIsT0FBTyxJQUFJLENBQUMsT0FBTyxDQUFDO0lBQ3hCLENBQUM7K0dBM0RpQix1QkFBdUI7bUhBQXZCLHVCQUF1Qjs7NEZBQXZCLHVCQUF1QjtrQkFENUMsVUFBVTs4QkFpQkUsR0FBRztzQkFBWCxLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiXG5pbXBvcnQge1xuICBKc1BsdW1iVG9vbGtpdCxcbiAgVmVydGV4LFxuICBOb2RlLFxuICBPYmplY3REYXRhLFxuICBqc1BsdW1iVG9vbGtpdERPTUVsZW1lbnQsXG4gIFN1cmZhY2Vcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7SW5qZWN0YWJsZSwgSW5wdXQsIGluamVjdCwgQ2hhbmdlRGV0ZWN0b3JSZWZ9IGZyb20gXCJAYW5ndWxhci9jb3JlXCJcblxuLyoqXG4gKiBUaGUgb3JpZ2luYWwgYmFzZSBjbGFzcyBmb3IgY29tcG9uZW50cyB0aGF0IHdpbGwgYmUgcmVuZGVyZWQgYXMgTm9kZXMgKG9yIEdyb3VwcykuIEFzIG9mIDYuNjAuMCB0aGlzIGNsYXNzIGlzIGRlcHJlY2F0ZWRcbiAqIGFuZCB3aWxsIG5vdCBiZSBhdmFpbGFibGUgaW4gNy54LlxuICogQGdyb3VwIERlcHJlY2F0ZWRcbiAqIEBkZXByZWNhdGVkXG4gKi9cbkBJbmplY3RhYmxlKClcbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBMZWdhY3lCYXNlTm9kZUNvbXBvbmVudCB7XG5cbiAgICB0b29sa2l0OkpzUGx1bWJUb29sa2l0XG4gICAgc3VyZmFjZTpTdXJmYWNlXG4gICAgX2VsOmpzUGx1bWJUb29sa2l0RE9NRWxlbWVudFxuICAgIG1vZGVsT2JqZWN0OlZlcnRleFxuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gICAgY2hhbmdlRGV0ZWN0b3JSZWYgPSBpbmplY3QoQ2hhbmdlRGV0ZWN0b3JSZWYpXG5cbiAgIC8qKlxuICAgICogRGF0YSBvYmplY3QgZm9yIHRoZSBub2RlXG4gICAgKiBAcHVibGljXG4gICAgKi9cbiAgICBASW5wdXQoKSBvYmo6IE9iamVjdERhdGE7XG5cbiAgICAvKipcbiAgICAgKiBHZXRzIHRoZSBub2RlIHRoYXQgdGhpcyBjb21wb25lbnQgcmVwcmVzZW50cy5cbiAgICAgKiBAcHVibGljXG4gICAgICovXG4gICAgZ2V0Tm9kZSgpOk5vZGUgeyByZXR1cm4gdGhpcy50b29sa2l0LmdldE5vZGUodGhpcy50b29sa2l0LmdldE5vZGVJZCh0aGlzLm9iaikpOyB9XG5cbiAgICAvKipcbiAgICAgKiBJbnN0cnVjdHMgdGhlIFRvb2xraXQgdG8gYWRkIGEgbmV3IHBvcnQgd2l0aCB0aGUgZ2l2ZW4gZGF0YSB0byB0aGUgdmVydGV4IHRoaXMgY29tcG9uZW50IHJlcHJlc2VudHMuXG4gICAgICogQHBhcmFtIHR5cGVcbiAgICAgKiBAcGFyYW0gZGF0YVxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICBhZGROZXdQb3J0KHR5cGU6c3RyaW5nLCBkYXRhOk9iamVjdERhdGEpOnZvaWQge1xuICAgICAgICB0aGlzLnRvb2xraXQuYWRkTmV3UG9ydCh0aGlzLmdldE5vZGUoKSwgdHlwZSwgZGF0YSlcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBTaG9ydGN1dCBtZXRob2QgdG8gdXBkYXRlIHRoZSBjdXJyZW50IGRhdGEgYmFja2luZyB0aGlzIG5vZGUsIGZvciBjb252ZW5pZW5jZS5cbiAgICAgKiBAcGFyYW0gZGF0YVxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICB1cGRhdGVOb2RlKGRhdGE6T2JqZWN0RGF0YSk6dm9pZCB7XG4gICAgICAgIHRoaXMudG9vbGtpdC51cGRhdGVOb2RlKHRoaXMuZ2V0Tm9kZSgpLCBkYXRhKVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFNob3J0Y3V0IG1ldGhvZCB0byByZW1vdmUgdGhlIG5vZGUgKGFuZCB0aGVyZWZvcmUgdGhpcyB3aG9sZSBjb21wb25lbnQpXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIHJlbW92ZU5vZGUoKTp2b2lkIHtcbiAgICAgICAgdGhpcy50b29sa2l0LnJlbW92ZU5vZGUodGhpcy5nZXROb2RlKCkpXG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGludGVybmFsXG4gICAgICovXG4gICAgbmdPbkRlc3Ryb3koKSB7XG4gICAgICAgIGRlbGV0ZSAodGhpcy5fZWwgYXMgYW55KS5fanNQbHVtYk5nQ29tcG9uZW50Ll9lbDtcbiAgICAgICAgZGVsZXRlIHRoaXMuX2VsO1xuICAgICAgICBkZWxldGUgdGhpcy50b29sa2l0O1xuICAgICAgICBkZWxldGUgdGhpcy5zdXJmYWNlO1xuICAgIH1cbn1cbiJdfQ==
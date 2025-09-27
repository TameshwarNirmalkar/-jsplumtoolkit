import { EVENT_PORT_UPDATED, log } from "@jsplumbtoolkit/browser-ui";
import { ChangeDetectorRef, Directive, inject, Input, signal } from "@angular/core";
import * as i0 from "@angular/core";
/**
 * The base class for components used to render ports. You must extend this component if you use a component for rendering
 * ports. Your extension of this component needs to declare a constructor that takes an `ElementRef`. When you call the port
 * component you need to pass the port's backing data as `obj` and its parent node/group component as `parent`.
 *
 * Note that you cannot mix this and {@link LegacyBaseNodeComponent}. This component expects its parent to be a {@link BaseNodeComponent} or
 * {@link BaseGroupComponent}.
 *
 * Note also that if you implement `ngOnInit` or `ngAfterViewInit` you must call the superclass implementation from within your
 * method implementation.
 *
 * @group Components
 */
export class BasePortComponent {
    /**
     * Listens for an update event on the Toolkit. When the updated vertex's ID matches this component's vertex's id, we set a new value on `objSignal`.
     * @param n
     * @internal
     */
    _signalBinding(n) {
        if (this.parent != null) {
            if (n.vertex.id === this.parent.obj['id'] && n.port.id === this.obj['id']) {
                this.objSignal.set(this.obj);
            }
        }
    }
    /**
     * BasePortComponent requires an ElementRef to be passed in.
     * @public
     * @param el
     */
    constructor(el) {
        this.el = el;
        /**
         * This signal represents the underlying data for the vertex this component represents.
         * @public
         */
        this.objSignal = signal(undefined);
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        el.nativeElement._jsPlumbNgComponent = this;
    }
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit() {
        if (this.obj == null) {
            log(`WARN: cannot instantiate port component; "obj" not set`);
            return;
        }
        if (this.parent == null) {
            log(`WARN: cannot instantiate port component; "parent" not set (you need to set parent to be a BaseNodeComponent or BaseGroupComponent on this component in your template)`);
            return;
        }
        this.objSignal.set(this.obj);
        this._signalBinder = this._signalBinding.bind(this);
        this.parent.toolkit.bind(EVENT_PORT_UPDATED, this._signalBinder);
    }
    /**
     * Returns the Port backing this component.
     * @public
     */
    getPort() {
        return this.parent.getVertex().getPort(this.parent.toolkit.getPortId(this.obj));
    }
    /**
     * Returns the ID of the port. This is the ID of the port on its node/group, not the unique id of the port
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
        this.parent.toolkit.removePort(this.parent.getVertex(), this.getPortId());
    }
    /**
     * @internal
     */
    ngOnDestroy() {
        this.parent.toolkit.unbind(EVENT_PORT_UPDATED, this._signalBinder);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BasePortComponent, deps: [{ token: i0.ElementRef }], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "16.2.12", type: BasePortComponent, selector: "jtk-base-port", inputs: { parent: "parent", obj: "obj" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BasePortComponent, decorators: [{
            type: Directive,
            args: [{
                    selector: 'jtk-base-port'
                }]
        }], ctorParameters: function () { return [{ type: i0.ElementRef }]; }, propDecorators: { parent: [{
                type: Input
            }], obj: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzZS5wb3J0LmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2Jhc2UucG9ydC5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQU1MLGtCQUFrQixFQUNDLEdBQUcsRUFDdkIsTUFBTSw0QkFBNEIsQ0FBQTtBQUVuQyxPQUFPLEVBRUwsaUJBQWlCLEVBQ2pCLFNBQVMsRUFFVCxNQUFNLEVBRU4sS0FBSyxFQUVMLE1BQU0sRUFDUCxNQUFNLGVBQWUsQ0FBQTs7QUFJdEI7Ozs7Ozs7Ozs7OztHQVlHO0FBSUgsTUFBTSxPQUFPLGlCQUFpQjtJQWM1Qjs7OztPQUlHO0lBQ0ssY0FBYyxDQUFDLENBQW1CO1FBQ3hDLElBQUksSUFBSSxDQUFDLE1BQU0sSUFBSSxJQUFJLEVBQUU7WUFDdkIsSUFBSSxDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsS0FBSyxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLEVBQUUsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFO2dCQUN6RSxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUE7YUFDN0I7U0FDRjtJQUNILENBQUM7SUFtQkQ7Ozs7T0FJRztJQUNILFlBQW1CLEVBQWE7UUFBYixPQUFFLEdBQUYsRUFBRSxDQUFXO1FBekNoQzs7O1dBR0c7UUFDTSxjQUFTLEdBQUcsTUFBTSxDQUFJLFNBQVUsQ0FBQyxDQUFDO1FBMkIzQzs7V0FFRztRQUNILHNCQUFpQixHQUFHLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxDQUFBO1FBUTNDLEVBQUUsQ0FBQyxhQUFhLENBQUMsbUJBQW1CLEdBQUcsSUFBSSxDQUFBO0lBQzdDLENBQUM7SUFFRDs7O09BR0c7SUFDSCxRQUFRO1FBQ04sSUFBSSxJQUFJLENBQUMsR0FBRyxJQUFJLElBQUksRUFBRTtZQUNwQixHQUFHLENBQUMsd0RBQXdELENBQUMsQ0FBQTtZQUM3RCxPQUFNO1NBQ1A7UUFFRCxJQUFJLElBQUksQ0FBQyxNQUFNLElBQUksSUFBSSxFQUFFO1lBQ3ZCLEdBQUcsQ0FBQyx1S0FBdUssQ0FBQyxDQUFBO1lBQzVLLE9BQU07U0FDUDtRQUVELElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUM3QixJQUFJLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFBO1FBQ25ELElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxrQkFBa0IsRUFBRSxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUE7SUFDbEUsQ0FBQztJQUVEOzs7T0FHRztJQUNILE9BQU87UUFDTCxPQUFPLElBQUksQ0FBQyxNQUFNLENBQUMsU0FBUyxFQUFFLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQTtJQUNqRixDQUFDO0lBRUQ7Ozs7T0FJRztJQUNILFNBQVM7UUFDUCxPQUFPLElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUE7SUFDaEQsQ0FBQztJQUVEOzs7O09BSUc7SUFDSCxVQUFVLENBQUMsSUFBZTtRQUN4QixJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxFQUFFLElBQUksQ0FBQyxDQUFBO0lBQ3RELENBQUM7SUFFRDs7O09BR0c7SUFDSCxVQUFVO1FBQ1IsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsU0FBUyxFQUFFLEVBQUUsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUE7SUFDM0UsQ0FBQztJQUVEOztPQUVHO0lBQ0gsV0FBVztRQUNULElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxrQkFBa0IsRUFBRSxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUE7SUFDcEUsQ0FBQzsrR0FoSFUsaUJBQWlCO21HQUFqQixpQkFBaUI7OzRGQUFqQixpQkFBaUI7a0JBSDdCLFNBQVM7bUJBQUM7b0JBQ1QsUUFBUSxFQUFFLGVBQWU7aUJBQzFCO2lHQWdDVSxNQUFNO3NCQUFkLEtBQUs7Z0JBTUcsR0FBRztzQkFBWCxLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgT2JqZWN0RGF0YSxcbiAgUG9ydCxcbiAgTm9kZSxcbiAgR3JvdXAsXG4gIG9iamVjdHNFcXVhbCxcbiAgRVZFTlRfUE9SVF9VUERBVEVELFxuICBQb3J0VXBkYXRlZFBhcmFtcywgbG9nXG59IGZyb20gXCJAanNwbHVtYnRvb2xraXQvYnJvd3Nlci11aVwiXG5cbmltcG9ydCB7XG4gIEFmdGVyVmlld0luaXQsXG4gIENoYW5nZURldGVjdG9yUmVmLFxuICBEaXJlY3RpdmUsXG4gIEVsZW1lbnRSZWYsXG4gIGluamVjdCxcbiAgSW5qZWN0YWJsZSxcbiAgSW5wdXQsXG4gIE9uSW5pdCxcbiAgc2lnbmFsXG59IGZyb20gXCJAYW5ndWxhci9jb3JlXCJcbmltcG9ydCB7QmFzZVZlcnRleENvbXBvbmVudH0gZnJvbSBcIi4vYmFzZS52ZXJ0ZXguY29tcG9uZW50XCJcblxuXG4vKipcbiAqIFRoZSBiYXNlIGNsYXNzIGZvciBjb21wb25lbnRzIHVzZWQgdG8gcmVuZGVyIHBvcnRzLiBZb3UgbXVzdCBleHRlbmQgdGhpcyBjb21wb25lbnQgaWYgeW91IHVzZSBhIGNvbXBvbmVudCBmb3IgcmVuZGVyaW5nXG4gKiBwb3J0cy4gWW91ciBleHRlbnNpb24gb2YgdGhpcyBjb21wb25lbnQgbmVlZHMgdG8gZGVjbGFyZSBhIGNvbnN0cnVjdG9yIHRoYXQgdGFrZXMgYW4gYEVsZW1lbnRSZWZgLiBXaGVuIHlvdSBjYWxsIHRoZSBwb3J0XG4gKiBjb21wb25lbnQgeW91IG5lZWQgdG8gcGFzcyB0aGUgcG9ydCdzIGJhY2tpbmcgZGF0YSBhcyBgb2JqYCBhbmQgaXRzIHBhcmVudCBub2RlL2dyb3VwIGNvbXBvbmVudCBhcyBgcGFyZW50YC5cbiAqXG4gKiBOb3RlIHRoYXQgeW91IGNhbm5vdCBtaXggdGhpcyBhbmQge0BsaW5rIExlZ2FjeUJhc2VOb2RlQ29tcG9uZW50fS4gVGhpcyBjb21wb25lbnQgZXhwZWN0cyBpdHMgcGFyZW50IHRvIGJlIGEge0BsaW5rIEJhc2VOb2RlQ29tcG9uZW50fSBvclxuICoge0BsaW5rIEJhc2VHcm91cENvbXBvbmVudH0uXG4gKlxuICogTm90ZSBhbHNvIHRoYXQgaWYgeW91IGltcGxlbWVudCBgbmdPbkluaXRgIG9yIGBuZ0FmdGVyVmlld0luaXRgIHlvdSBtdXN0IGNhbGwgdGhlIHN1cGVyY2xhc3MgaW1wbGVtZW50YXRpb24gZnJvbSB3aXRoaW4geW91clxuICogbWV0aG9kIGltcGxlbWVudGF0aW9uLlxuICpcbiAqIEBncm91cCBDb21wb25lbnRzXG4gKi9cbkBEaXJlY3RpdmUoe1xuICBzZWxlY3RvcjogJ2p0ay1iYXNlLXBvcnQnXG59KVxuZXhwb3J0IGNsYXNzIEJhc2VQb3J0Q29tcG9uZW50PE8gPSBPYmplY3REYXRhPiBpbXBsZW1lbnRzIE9uSW5pdCB7XG5cbiAgLyoqXG4gICAqIERlY2xhcmUgYSBjbGFzcy1sZXZlbCBoYW5kbGVyIGZvciBKc1BsdW1iJ3MgcG9ydCB1cGRhdGUgZXZlbnQuICBUaGlzIGlzIG5lY2Vzc2FyeSBpbiBvcmRlciB0byBtYWludGFpbiB0aGUgYHRoaXNgIHJlZmVyZW5jZSBjb3JyZWN0bHksIGFuZCB0byBiZSBhYmxlIHRvIHVuYmluZCB0aGUgaGFuZGxlciB3aGVuIHRoaXMgY29tcG9uZW50IGlzIGRlc3Ryb3llZC5cbiAgICogQGludGVybmFsXG4gICAqL1xuICBwcml2YXRlIF9zaWduYWxCaW5kZXIhOihwYXJhbXM6UG9ydFVwZGF0ZWRQYXJhbXMpID0+IGFueVxuXG4gIC8qKlxuICAgKiBUaGlzIHNpZ25hbCByZXByZXNlbnRzIHRoZSB1bmRlcmx5aW5nIGRhdGEgZm9yIHRoZSB2ZXJ0ZXggdGhpcyBjb21wb25lbnQgcmVwcmVzZW50cy5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgcmVhZG9ubHkgb2JqU2lnbmFsID0gc2lnbmFsPE8+KHVuZGVmaW5lZCEpO1xuXG4gIC8qKlxuICAgKiBMaXN0ZW5zIGZvciBhbiB1cGRhdGUgZXZlbnQgb24gdGhlIFRvb2xraXQuIFdoZW4gdGhlIHVwZGF0ZWQgdmVydGV4J3MgSUQgbWF0Y2hlcyB0aGlzIGNvbXBvbmVudCdzIHZlcnRleCdzIGlkLCB3ZSBzZXQgYSBuZXcgdmFsdWUgb24gYG9ialNpZ25hbGAuXG4gICAqIEBwYXJhbSBuXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgcHJpdmF0ZSBfc2lnbmFsQmluZGluZyhuOlBvcnRVcGRhdGVkUGFyYW1zKSB7XG4gICAgaWYgKHRoaXMucGFyZW50ICE9IG51bGwpIHtcbiAgICAgIGlmIChuLnZlcnRleC5pZCA9PT0gdGhpcy5wYXJlbnQub2JqWydpZCddICYmIG4ucG9ydC5pZCA9PT0gdGhpcy5vYmpbJ2lkJ10pIHtcbiAgICAgICAgdGhpcy5vYmpTaWduYWwuc2V0KHRoaXMub2JqKVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBQYXJlbnQgbm9kZSAob3IgZ3JvdXApIGNvbXBvbmVudC4gUmVxdWlyZWQuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIEBJbnB1dCgpIHBhcmVudDpCYXNlVmVydGV4Q29tcG9uZW50PE5vZGV8R3JvdXA+O1xuXG4gIC8qKlxuICAgKiBEYXRhIG9iamVjdCBmb3IgdGhlIHBvcnQuIFJlcXVpcmVkLlxuICAgKiBAcHVibGljXG4gICAqL1xuICBASW5wdXQoKSBvYmo6IE87XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgY2hhbmdlRGV0ZWN0b3JSZWYgPSBpbmplY3QoQ2hhbmdlRGV0ZWN0b3JSZWYpXG5cbiAgLyoqXG4gICAqIEJhc2VQb3J0Q29tcG9uZW50IHJlcXVpcmVzIGFuIEVsZW1lbnRSZWYgdG8gYmUgcGFzc2VkIGluLlxuICAgKiBAcHVibGljXG4gICAqIEBwYXJhbSBlbFxuICAgKi9cbiAgY29uc3RydWN0b3IocHVibGljIGVsOkVsZW1lbnRSZWYpIHtcbiAgICBlbC5uYXRpdmVFbGVtZW50Ll9qc1BsdW1iTmdDb21wb25lbnQgPSB0aGlzXG4gIH1cblxuICAvKipcbiAgICogU2V0dXAgdGhlIG9ialNpZ25hbCBhbmQgYmluZCBhbiBldmVudCBoYW5kbGVyIHRvIGl0LlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIG5nT25Jbml0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm9iaiA9PSBudWxsKSB7XG4gICAgICBsb2coYFdBUk46IGNhbm5vdCBpbnN0YW50aWF0ZSBwb3J0IGNvbXBvbmVudDsgXCJvYmpcIiBub3Qgc2V0YClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmICh0aGlzLnBhcmVudCA9PSBudWxsKSB7XG4gICAgICBsb2coYFdBUk46IGNhbm5vdCBpbnN0YW50aWF0ZSBwb3J0IGNvbXBvbmVudDsgXCJwYXJlbnRcIiBub3Qgc2V0ICh5b3UgbmVlZCB0byBzZXQgcGFyZW50IHRvIGJlIGEgQmFzZU5vZGVDb21wb25lbnQgb3IgQmFzZUdyb3VwQ29tcG9uZW50IG9uIHRoaXMgY29tcG9uZW50IGluIHlvdXIgdGVtcGxhdGUpYClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRoaXMub2JqU2lnbmFsLnNldCh0aGlzLm9iaik7XG4gICAgdGhpcy5fc2lnbmFsQmluZGVyID0gdGhpcy5fc2lnbmFsQmluZGluZy5iaW5kKHRoaXMpXG4gICAgdGhpcy5wYXJlbnQudG9vbGtpdC5iaW5kKEVWRU5UX1BPUlRfVVBEQVRFRCwgdGhpcy5fc2lnbmFsQmluZGVyKVxuICB9XG5cbiAgLyoqXG4gICAqIFJldHVybnMgdGhlIFBvcnQgYmFja2luZyB0aGlzIGNvbXBvbmVudC5cbiAgICogQHB1YmxpY1xuICAgKi9cbiAgZ2V0UG9ydCgpOlBvcnQge1xuICAgIHJldHVybiB0aGlzLnBhcmVudC5nZXRWZXJ0ZXgoKS5nZXRQb3J0KHRoaXMucGFyZW50LnRvb2xraXQuZ2V0UG9ydElkKHRoaXMub2JqKSlcbiAgfVxuXG4gIC8qKlxuICAgKiBSZXR1cm5zIHRoZSBJRCBvZiB0aGUgcG9ydC4gVGhpcyBpcyB0aGUgSUQgb2YgdGhlIHBvcnQgb24gaXRzIG5vZGUvZ3JvdXAsIG5vdCB0aGUgdW5pcXVlIGlkIG9mIHRoZSBwb3J0XG4gICAqIGFjcm9zcyB0aGUgZW50aXJlIGdyYXBoLlxuICAgKiBAcHVibGljXG4gICAqL1xuICBnZXRQb3J0SWQoKTpzdHJpbmcge1xuICAgIHJldHVybiB0aGlzLnBhcmVudC50b29sa2l0LmdldFBvcnRJZCh0aGlzLm9iailcbiAgfVxuXG4gIC8qKlxuICAgKiBVcGRhdGVzIHRoZSBkYXRhIGZvciB0aGUgcG9ydCBiYWNraW5nIHRoaXMgY29tcG9uZW50LCByZWRyYXdpbmcgdGhlIGNvbXBvbmVudC5cbiAgICogQHBhcmFtIGRhdGFcbiAgICogQHB1YmxpY1xuICAgKi9cbiAgdXBkYXRlUG9ydChkYXRhOk9iamVjdERhdGEpOnZvaWQge1xuICAgIHRoaXMucGFyZW50LnRvb2xraXQudXBkYXRlUG9ydCh0aGlzLmdldFBvcnQoKSwgZGF0YSlcbiAgfVxuXG4gIC8qKlxuICAgKiBSZW1vdmVzIHRoZSBwb3J0IGJhY2tpbmcgdGhpcyBjb21wb25lbnQgZnJvbSB0aGUgZGF0YSBtb2RlbCBhbmQgZnJvbSB0aGUgVUkuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIHJlbW92ZVBvcnQoKTp2b2lkIHtcbiAgICB0aGlzLnBhcmVudC50b29sa2l0LnJlbW92ZVBvcnQodGhpcy5wYXJlbnQuZ2V0VmVydGV4KCksIHRoaXMuZ2V0UG9ydElkKCkpXG4gIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBuZ09uRGVzdHJveSgpIHtcbiAgICB0aGlzLnBhcmVudC50b29sa2l0LnVuYmluZChFVkVOVF9QT1JUX1VQREFURUQsIHRoaXMuX3NpZ25hbEJpbmRlcilcbiAgfVxufVxuIl19
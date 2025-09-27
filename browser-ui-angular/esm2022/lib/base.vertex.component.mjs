import { ChangeDetectorRef, inject, Injectable, Input, signal } from "@angular/core";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Nodes and Groups. You should not extend this
 * component - you should extend {@link BaseNodeComponent} or {@link BaseGroupComponent}.
 * @group Components
 */
export class BaseVertexComponent {
    constructor() {
        /**
         * @internal
         */
        this.changeDetectorRef = inject(ChangeDetectorRef);
        /**
         * This signal represents the underlying data for the vertex this component represents.
         */
        this.objSignal = signal(undefined);
    }
    /**
     * Setup the objSignal and bind an event handler to it.
     * @internal
     */
    ngOnInit() {
        this.objSignal.set(this.obj);
    }
    /**
     * Gets the vertex that this component represents.
     * @public
     */
    getVertex() { return this._getVertex(); }
    /**
     * @internal
     */
    ngOnDestroy() {
        delete this._el._jsPlumbNgComponent._el;
        delete this._el;
        delete this.toolkit;
        delete this.surface;
    }
    /**
     * Removes the vertex this component represents from the data model, which will cause this component to be cleaned up.
     * @public
     */
    removeVertex() {
        this.toolkit.remove(this.getVertex());
    }
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type, data) {
        this.toolkit.addNewPort(this.getVertex(), type, data);
    }
    /**
     * Shortcut method to update the current data backing this vertex, for convenience.
     * @param data
     * @public
     */
    updateVertex(data) {
        this.toolkit.updateVertex(this.getVertex(), data);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseVertexComponent, decorators: [{
            type: Injectable
        }], propDecorators: { obj: [{
                type: Input
            }], toolkit: [{
                type: Input
            }], surface: [{
                type: Input
            }], modelObject: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzZS52ZXJ0ZXguY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvanNwbHVtYnRvb2xraXQvYnJvd3Nlci11aS1hbmd1bGFyL3NyYy9saWIvYmFzZS52ZXJ0ZXguY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNBLE9BQU8sRUFBQyxpQkFBaUIsRUFBRSxNQUFNLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBVSxNQUFNLEVBQUMsTUFBTSxlQUFlLENBQUE7O0FBUTFGOzs7O0dBSUc7QUFFSCxNQUFNLE9BQWdCLG1CQUFtQjtJQUR6QztRQWdDRTs7V0FFRztRQUNILHNCQUFpQixHQUFHLE1BQU0sQ0FBQyxpQkFBaUIsQ0FBQyxDQUFBO1FBRTdDOztXQUVHO1FBQ00sY0FBUyxHQUFHLE1BQU0sQ0FBSSxTQUFVLENBQUMsQ0FBQztLQTZENUM7SUEzREM7OztPQUdHO0lBQ0gsUUFBUTtRQUNOLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQTtJQUM5QixDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsU0FBUyxLQUFPLE9BQU8sSUFBSSxDQUFDLFVBQVUsRUFBRSxDQUFBLENBQUMsQ0FBQztJQVMxQzs7T0FFRztJQUNILFdBQVc7UUFDVCxPQUFRLElBQUksQ0FBQyxHQUFXLENBQUMsbUJBQW1CLENBQUMsR0FBRyxDQUFDO1FBQ2pELE9BQU8sSUFBSSxDQUFDLEdBQUcsQ0FBQztRQUNoQixPQUFPLElBQUksQ0FBQyxPQUFPLENBQUM7UUFDcEIsT0FBTyxJQUFJLENBQUMsT0FBTyxDQUFDO0lBQ3RCLENBQUM7SUFFRDs7O09BR0c7SUFDSCxZQUFZO1FBQ1YsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUE7SUFDdkMsQ0FBQztJQUVEOzs7OztPQUtHO0lBQ0gsVUFBVSxDQUFDLElBQVcsRUFBRSxJQUFlO1FBQ3JDLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsRUFBRSxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUE7SUFDdkQsQ0FBQztJQUVEOzs7O09BSUc7SUFDSCxZQUFZLENBQUMsSUFBZTtRQUMxQixJQUFJLENBQUMsT0FBTyxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLEVBQUUsSUFBSSxDQUFDLENBQUE7SUFDbkQsQ0FBQzsrR0FqR21CLG1CQUFtQjttSEFBbkIsbUJBQW1COzs0RkFBbkIsbUJBQW1CO2tCQUR4QyxVQUFVOzhCQU9BLEdBQUc7c0JBQVgsS0FBSztnQkFNRyxPQUFPO3NCQUFmLEtBQUs7Z0JBTUcsT0FBTztzQkFBZixLQUFLO2dCQU1HLFdBQVc7c0JBQW5CLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJcbmltcG9ydCB7Q2hhbmdlRGV0ZWN0b3JSZWYsIGluamVjdCwgSW5qZWN0YWJsZSwgSW5wdXQsIE9uSW5pdCwgc2lnbmFsfSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge1xuICBPYmplY3REYXRhLFxuICBOb2RlLFxuICBKc1BsdW1iVG9vbGtpdCwgU3VyZmFjZSxcbiAgQnJvd3NlckVsZW1lbnRcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcblxuLyoqXG4gKiBUaGUgYmFzZSBjbGFzcyBmb3IgY29tcG9uZW50cyB0aGF0IHdpbGwgYmUgcmVuZGVyZWQgYXMgTm9kZXMgYW5kIEdyb3Vwcy4gWW91IHNob3VsZCBub3QgZXh0ZW5kIHRoaXNcbiAqIGNvbXBvbmVudCAtIHlvdSBzaG91bGQgZXh0ZW5kIHtAbGluayBCYXNlTm9kZUNvbXBvbmVudH0gb3Ige0BsaW5rIEJhc2VHcm91cENvbXBvbmVudH0uXG4gKiBAZ3JvdXAgQ29tcG9uZW50c1xuICovXG5ASW5qZWN0YWJsZSgpXG5leHBvcnQgYWJzdHJhY3QgY2xhc3MgQmFzZVZlcnRleENvbXBvbmVudDxUIGV4dGVuZHMgTm9kZSwgTyA9IE9iamVjdERhdGE+IGltcGxlbWVudHMgT25Jbml0IHtcblxuICAvKipcbiAgICogRGF0YSBvYmplY3QgZm9yIHRoZSB2ZXJ0ZXhcbiAgICogQHB1YmxpY1xuICAgKi9cbiAgQElucHV0KCkgb2JqOiBPO1xuXG4gIC8qKlxuICAgKiBVbmRlcmx5aW5nIFRvb2xraXQuIEpzUGx1bWIgc2V0cyB0aGlzLlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIEBJbnB1dCgpIHRvb2xraXQ6IEpzUGx1bWJUb29sa2l0O1xuXG4gIC8qKlxuICAgKiBVbmRlcmx5aW5nIFN1cmZhY2UuIEpzUGx1bWIgc2V0cyB0aGlzLlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIEBJbnB1dCgpIHN1cmZhY2U6IFN1cmZhY2U7XG5cbiAgLyoqXG4gICAqIFVuZGVybHlpbmcgbW9kZWwgb2JqZWN0LiBKc1BsdW1iIHNldHMgdGhpcy5cbiAgICogQGludGVybmFsXG4gICAqL1xuICBASW5wdXQoKSBtb2RlbE9iamVjdDpUO1xuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIF9lbDpCcm93c2VyRWxlbWVudFxuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIGNoYW5nZURldGVjdG9yUmVmID0gaW5qZWN0KENoYW5nZURldGVjdG9yUmVmKVxuXG4gIC8qKlxuICAgKiBUaGlzIHNpZ25hbCByZXByZXNlbnRzIHRoZSB1bmRlcmx5aW5nIGRhdGEgZm9yIHRoZSB2ZXJ0ZXggdGhpcyBjb21wb25lbnQgcmVwcmVzZW50cy5cbiAgICovXG4gIHJlYWRvbmx5IG9ialNpZ25hbCA9IHNpZ25hbDxPPih1bmRlZmluZWQhKTtcblxuICAvKipcbiAgICogU2V0dXAgdGhlIG9ialNpZ25hbCBhbmQgYmluZCBhbiBldmVudCBoYW5kbGVyIHRvIGl0LlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIG5nT25Jbml0KCk6IHZvaWQge1xuICAgIHRoaXMub2JqU2lnbmFsLnNldCh0aGlzLm9iailcbiAgfVxuXG4gIC8qKlxuICAgKiBHZXRzIHRoZSB2ZXJ0ZXggdGhhdCB0aGlzIGNvbXBvbmVudCByZXByZXNlbnRzLlxuICAgKiBAcHVibGljXG4gICAqL1xuICBnZXRWZXJ0ZXgoKTpUIHsgcmV0dXJuIHRoaXMuX2dldFZlcnRleCgpIH1cblxuICAvKipcbiAgICogU3ViY2xhc3NlcyBzaG91bGQgaW1wbGVtZW50IHRvIHJldHVybiB0aGUgYXBwcm9wcmlhdGUgdmVydGV4IHR5cGUuXG4gICAqIEBwcml2YXRlXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgYWJzdHJhY3QgX2dldFZlcnRleCgpOlRcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBuZ09uRGVzdHJveSgpIHtcbiAgICBkZWxldGUgKHRoaXMuX2VsIGFzIGFueSkuX2pzUGx1bWJOZ0NvbXBvbmVudC5fZWw7XG4gICAgZGVsZXRlIHRoaXMuX2VsO1xuICAgIGRlbGV0ZSB0aGlzLnRvb2xraXQ7XG4gICAgZGVsZXRlIHRoaXMuc3VyZmFjZTtcbiAgfVxuXG4gIC8qKlxuICAgKiBSZW1vdmVzIHRoZSB2ZXJ0ZXggdGhpcyBjb21wb25lbnQgcmVwcmVzZW50cyBmcm9tIHRoZSBkYXRhIG1vZGVsLCB3aGljaCB3aWxsIGNhdXNlIHRoaXMgY29tcG9uZW50IHRvIGJlIGNsZWFuZWQgdXAuXG4gICAqIEBwdWJsaWNcbiAgICovXG4gIHJlbW92ZVZlcnRleCgpIHtcbiAgICB0aGlzLnRvb2xraXQucmVtb3ZlKHRoaXMuZ2V0VmVydGV4KCkpXG4gIH1cblxuICAvKipcbiAgICogSW5zdHJ1Y3RzIHRoZSBUb29sa2l0IHRvIGFkZCBhIG5ldyBwb3J0IHdpdGggdGhlIGdpdmVuIGRhdGEgdG8gdGhlIHZlcnRleCB0aGlzIGNvbXBvbmVudCByZXByZXNlbnRzLlxuICAgKiBAcGFyYW0gdHlwZVxuICAgKiBAcGFyYW0gZGF0YVxuICAgKiBAcHVibGljXG4gICAqL1xuICBhZGROZXdQb3J0KHR5cGU6c3RyaW5nLCBkYXRhOk9iamVjdERhdGEpOnZvaWQge1xuICAgIHRoaXMudG9vbGtpdC5hZGROZXdQb3J0KHRoaXMuZ2V0VmVydGV4KCksIHR5cGUsIGRhdGEpXG4gIH1cblxuICAvKipcbiAgICogU2hvcnRjdXQgbWV0aG9kIHRvIHVwZGF0ZSB0aGUgY3VycmVudCBkYXRhIGJhY2tpbmcgdGhpcyB2ZXJ0ZXgsIGZvciBjb252ZW5pZW5jZS5cbiAgICogQHBhcmFtIGRhdGFcbiAgICogQHB1YmxpY1xuICAgKi9cbiAgdXBkYXRlVmVydGV4KGRhdGE6T2JqZWN0RGF0YSk6dm9pZCB7XG4gICAgdGhpcy50b29sa2l0LnVwZGF0ZVZlcnRleCh0aGlzLmdldFZlcnRleCgpLCBkYXRhKVxuICB9XG5cblxufVxuIl19
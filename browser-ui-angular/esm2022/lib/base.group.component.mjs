import { Injectable } from "@angular/core";
import { BaseVertexComponent } from "./base.vertex.component";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Groups. Your Group components should extend this class.
 * @group Components
 */
export class BaseGroupComponent extends BaseVertexComponent {
    /**
     * Gets the node that this component represents.
     */
    getGroup() { return this.toolkit.getGroup(this.toolkit.getGroupId(this.obj)); }
    /**
     * @internal
     */
    _getVertex() {
        return this.getGroup();
    }
    /**
     * Shortcut method to update the current data backing this Group, for convenience.
     * @param data
     */
    updateGroup(data) {
        this.updateVertex(data);
    }
    /**
     * Shortcut method to remove the Group (and therefore this whole component)
     */
    removeGroup() {
        this.removeVertex();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent, deps: null, target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseGroupComponent, decorators: [{
            type: Injectable
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzZS5ncm91cC5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9iYXNlLmdyb3VwLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFLQSxPQUFPLEVBQUMsVUFBVSxFQUFDLE1BQU0sZUFBZSxDQUFBO0FBQ3hDLE9BQU8sRUFBQyxtQkFBbUIsRUFBQyxNQUFNLHlCQUF5QixDQUFBOztBQUUzRDs7O0dBR0c7QUFFSCxNQUFNLE9BQWdCLGtCQUFvQixTQUFRLG1CQUEwQjtJQUUxRTs7T0FFRztJQUNILFFBQVEsS0FBVyxPQUFPLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUVyRjs7T0FFRztJQUNILFVBQVU7UUFDUixPQUFPLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQTtJQUN4QixDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsV0FBVyxDQUFDLElBQWU7UUFDekIsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsQ0FBQTtJQUN6QixDQUFDO0lBRUQ7O09BRUc7SUFDSCxXQUFXO1FBQ1QsSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFBO0lBQ3JCLENBQUM7K0dBM0JtQixrQkFBa0I7bUhBQWxCLGtCQUFrQjs7NEZBQWxCLGtCQUFrQjtrQkFEdkMsVUFBVSIsInNvdXJjZXNDb250ZW50IjpbIlxuaW1wb3J0IHtcbiAgR3JvdXAsXG4gIE9iamVjdERhdGFcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7SW5qZWN0YWJsZX0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtCYXNlVmVydGV4Q29tcG9uZW50fSBmcm9tIFwiLi9iYXNlLnZlcnRleC5jb21wb25lbnRcIlxuXG4vKipcbiAqIFRoZSBiYXNlIGNsYXNzIGZvciBjb21wb25lbnRzIHRoYXQgd2lsbCBiZSByZW5kZXJlZCBhcyBHcm91cHMuIFlvdXIgR3JvdXAgY29tcG9uZW50cyBzaG91bGQgZXh0ZW5kIHRoaXMgY2xhc3MuXG4gKiBAZ3JvdXAgQ29tcG9uZW50c1xuICovXG5ASW5qZWN0YWJsZSgpXG5leHBvcnQgYWJzdHJhY3QgY2xhc3MgQmFzZUdyb3VwQ29tcG9uZW50ICBleHRlbmRzIEJhc2VWZXJ0ZXhDb21wb25lbnQ8R3JvdXA+IHtcblxuICAvKipcbiAgICogR2V0cyB0aGUgbm9kZSB0aGF0IHRoaXMgY29tcG9uZW50IHJlcHJlc2VudHMuXG4gICAqL1xuICBnZXRHcm91cCgpOkdyb3VwIHsgcmV0dXJuIHRoaXMudG9vbGtpdC5nZXRHcm91cCh0aGlzLnRvb2xraXQuZ2V0R3JvdXBJZCh0aGlzLm9iaikpOyB9XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKi9cbiAgX2dldFZlcnRleCgpOiBHcm91cCB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0R3JvdXAoKVxuICB9XG5cbiAgLyoqXG4gICAqIFNob3J0Y3V0IG1ldGhvZCB0byB1cGRhdGUgdGhlIGN1cnJlbnQgZGF0YSBiYWNraW5nIHRoaXMgR3JvdXAsIGZvciBjb252ZW5pZW5jZS5cbiAgICogQHBhcmFtIGRhdGFcbiAgICovXG4gIHVwZGF0ZUdyb3VwKGRhdGE6T2JqZWN0RGF0YSk6dm9pZCB7XG4gICAgdGhpcy51cGRhdGVWZXJ0ZXgoZGF0YSlcbiAgfVxuXG4gIC8qKlxuICAgKiBTaG9ydGN1dCBtZXRob2QgdG8gcmVtb3ZlIHRoZSBHcm91cCAoYW5kIHRoZXJlZm9yZSB0aGlzIHdob2xlIGNvbXBvbmVudClcbiAgICovXG4gIHJlbW92ZUdyb3VwKCk6dm9pZCB7XG4gICAgdGhpcy5yZW1vdmVWZXJ0ZXgoKVxuICB9XG5cbn1cbiJdfQ==
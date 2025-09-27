import { Injectable } from "@angular/core";
import { BaseVertexComponent } from "./base.vertex.component";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Nodes . Your node components should extend this class.
 * @group Components
 */
export class BaseNodeComponent extends BaseVertexComponent {
    /**
     * Gets the node that this component represents.
     */
    getNode() { return this.toolkit.getNode(this.toolkit.getNodeId(this.obj)); }
    /**
     * @internal
     */
    _getVertex() {
        return this.getNode();
    }
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     */
    updateNode(data) {
        this.updateVertex(data);
    }
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     */
    removeNode() {
        this.removeVertex();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent, deps: null, target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: BaseNodeComponent, decorators: [{
            type: Injectable
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzZS5ub2RlLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2Jhc2Uubm9kZS5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBS0EsT0FBTyxFQUFDLFVBQVUsRUFBQyxNQUFNLGVBQWUsQ0FBQTtBQUN4QyxPQUFPLEVBQUMsbUJBQW1CLEVBQUMsTUFBTSx5QkFBeUIsQ0FBQTs7QUFHM0Q7OztHQUdHO0FBRUgsTUFBTSxPQUFnQixpQkFBbUIsU0FBUSxtQkFBeUI7SUFFeEU7O09BRUc7SUFDSCxPQUFPLEtBQVUsT0FBTyxJQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFFakY7O09BRUc7SUFDSCxVQUFVO1FBQ1IsT0FBTyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUE7SUFDdkIsQ0FBQztJQUVEOzs7T0FHRztJQUNILFVBQVUsQ0FBQyxJQUFlO1FBQ3hCLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUE7SUFDekIsQ0FBQztJQUVEOztPQUVHO0lBQ0gsVUFBVTtRQUNSLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQTtJQUNyQixDQUFDOytHQTNCbUIsaUJBQWlCO21IQUFqQixpQkFBaUI7OzRGQUFqQixpQkFBaUI7a0JBRHRDLFVBQVUiLCJzb3VyY2VzQ29udGVudCI6WyJcbmltcG9ydCB7XG4gIE5vZGUsXG4gIE9iamVjdERhdGFcbn0gZnJvbSBcIkBqc3BsdW1idG9vbGtpdC9icm93c2VyLXVpXCJcbmltcG9ydCB7SW5qZWN0YWJsZX0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtCYXNlVmVydGV4Q29tcG9uZW50fSBmcm9tIFwiLi9iYXNlLnZlcnRleC5jb21wb25lbnRcIlxuXG5cbi8qKlxuICogVGhlIGJhc2UgY2xhc3MgZm9yIGNvbXBvbmVudHMgdGhhdCB3aWxsIGJlIHJlbmRlcmVkIGFzIE5vZGVzIC4gWW91ciBub2RlIGNvbXBvbmVudHMgc2hvdWxkIGV4dGVuZCB0aGlzIGNsYXNzLlxuICogQGdyb3VwIENvbXBvbmVudHNcbiAqL1xuQEluamVjdGFibGUoKVxuZXhwb3J0IGFic3RyYWN0IGNsYXNzIEJhc2VOb2RlQ29tcG9uZW50ICBleHRlbmRzIEJhc2VWZXJ0ZXhDb21wb25lbnQ8Tm9kZT4ge1xuXG4gIC8qKlxuICAgKiBHZXRzIHRoZSBub2RlIHRoYXQgdGhpcyBjb21wb25lbnQgcmVwcmVzZW50cy5cbiAgICovXG4gIGdldE5vZGUoKTpOb2RlIHsgcmV0dXJuIHRoaXMudG9vbGtpdC5nZXROb2RlKHRoaXMudG9vbGtpdC5nZXROb2RlSWQodGhpcy5vYmopKTsgfVxuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIF9nZXRWZXJ0ZXgoKTogTm9kZSB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0Tm9kZSgpXG4gIH1cblxuICAvKipcbiAgICogU2hvcnRjdXQgbWV0aG9kIHRvIHVwZGF0ZSB0aGUgY3VycmVudCBkYXRhIGJhY2tpbmcgdGhpcyBub2RlLCBmb3IgY29udmVuaWVuY2UuXG4gICAqIEBwYXJhbSBkYXRhXG4gICAqL1xuICB1cGRhdGVOb2RlKGRhdGE6T2JqZWN0RGF0YSk6dm9pZCB7XG4gICAgdGhpcy51cGRhdGVWZXJ0ZXgoZGF0YSlcbiAgfVxuXG4gIC8qKlxuICAgKiBTaG9ydGN1dCBtZXRob2QgdG8gcmVtb3ZlIHRoZSBub2RlIChhbmQgdGhlcmVmb3JlIHRoaXMgd2hvbGUgY29tcG9uZW50KVxuICAgKi9cbiAgcmVtb3ZlTm9kZSgpOnZvaWQge1xuICAgIHRoaXMucmVtb3ZlVmVydGV4KClcbiAgfVxuXG5cbn1cbiJdfQ==
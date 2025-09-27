import { Component, computed } from "@angular/core";
import { BaseNodeComponent } from "./base.node.component";
import * as i0 from "@angular/core";
/**
 * This component will be used as the default component when rendering nodes, if you do not provide a specific `component` mapping
 * for a given node type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
export class DefaultNodeComponent extends BaseNodeComponent {
    constructor() {
        super(...arguments);
        this.label = computed(() => this.objSignal().label || "");
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultNodeComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: DefaultNodeComponent, selector: "ng-component", usesInheritance: true, ngImport: i0, template: `<div class="jtk-default-node">{{label()}}</div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultNodeComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div class="jtk-default-node">{{label()}}</div>`
                }]
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVmYXVsdC1ub2RlLWNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2RlZmF1bHQtbm9kZS1jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0EsT0FBTyxFQUFDLFNBQVMsRUFBRSxRQUFRLEVBQUMsTUFBTSxlQUFlLENBQUE7QUFDakQsT0FBTyxFQUFDLGlCQUFpQixFQUFDLE1BQU0sdUJBQXVCLENBQUE7O0FBRXZEOzs7OztHQUtHO0FBSUgsTUFBTSxPQUFPLG9CQUFxQixTQUFRLGlCQUFpQjtJQUgzRDs7UUFLVyxVQUFLLEdBQUcsUUFBUSxDQUFFLEdBQUcsRUFBRSxDQUM5QixJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsS0FBSyxJQUFJLEVBQUUsQ0FDN0IsQ0FBQztLQUVIOytHQU5ZLG9CQUFvQjttR0FBcEIsb0JBQW9CLDJFQUZ0QixpREFBaUQ7OzRGQUUvQyxvQkFBb0I7a0JBSGhDLFNBQVM7bUJBQUM7b0JBQ1QsUUFBUSxFQUFDLGlEQUFpRDtpQkFDM0QiLCJzb3VyY2VzQ29udGVudCI6WyJcbmltcG9ydCB7Q29tcG9uZW50LCBjb21wdXRlZH0gZnJvbSBcIkBhbmd1bGFyL2NvcmVcIlxuaW1wb3J0IHtCYXNlTm9kZUNvbXBvbmVudH0gZnJvbSBcIi4vYmFzZS5ub2RlLmNvbXBvbmVudFwiXG5cbi8qKlxuICogVGhpcyBjb21wb25lbnQgd2lsbCBiZSB1c2VkIGFzIHRoZSBkZWZhdWx0IGNvbXBvbmVudCB3aGVuIHJlbmRlcmluZyBub2RlcywgaWYgeW91IGRvIG5vdCBwcm92aWRlIGEgc3BlY2lmaWMgYGNvbXBvbmVudGAgbWFwcGluZ1xuICogZm9yIGEgZ2l2ZW4gbm9kZSB0eXBlIGluIHlvdXIgdmlldy4gSXQgd2lsbCBhdHRlbXB0IHRvIHdyaXRlIHRoZSBncm91cCdzIGBsYWJlbGAgcHJvcGVydHkgaW50byB0aGUgdGVtcGxhdGUsIG9yIHdpbGwgdXNlIGFuXG4gKiBlbXB0eSBzdHJpbmcgaWYgdGhhdCBpcyBub3QgZGVmaW5lZC5cbiAqIEBncm91cCBDb21wb25lbnRzXG4gKi9cbkBDb21wb25lbnQoe1xuICB0ZW1wbGF0ZTpgPGRpdiBjbGFzcz1cImp0ay1kZWZhdWx0LW5vZGVcIj57e2xhYmVsKCl9fTwvZGl2PmBcbn0pXG5leHBvcnQgY2xhc3MgRGVmYXVsdE5vZGVDb21wb25lbnQgZXh0ZW5kcyBCYXNlTm9kZUNvbXBvbmVudCB7XG5cbiAgcmVhZG9ubHkgbGFiZWwgPSBjb21wdXRlZCggKCkgPT5cbiAgICB0aGlzLm9ialNpZ25hbCgpLmxhYmVsIHx8IFwiXCJcbiAgKTtcblxufVxuIl19
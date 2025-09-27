import { Component, computed } from "@angular/core";
import { BaseGroupComponent } from "./base.group.component";
import * as i0 from "@angular/core";
/**
 * This component will be used as the default component when rendering groups, if you do not provide a specific `component` mapping
 * for a given group type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
export class DefaultGroupComponent extends BaseGroupComponent {
    constructor() {
        super(...arguments);
        this.label = computed(() => this.objSignal().label || "");
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultGroupComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "16.2.12", type: DefaultGroupComponent, selector: "ng-component", usesInheritance: true, ngImport: i0, template: `<div class="jtk-default-group">{{label()}}</div>`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: DefaultGroupComponent, decorators: [{
            type: Component,
            args: [{
                    template: `<div class="jtk-default-group">{{label()}}</div>`
                }]
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVmYXVsdC1ncm91cC1jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9qc3BsdW1idG9vbGtpdC9icm93c2VyLXVpLWFuZ3VsYXIvc3JjL2xpYi9kZWZhdWx0LWdyb3VwLWNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQUMsU0FBUyxFQUFFLFFBQVEsRUFBQyxNQUFNLGVBQWUsQ0FBQTtBQUNqRCxPQUFPLEVBQUMsa0JBQWtCLEVBQUMsTUFBTSx3QkFBd0IsQ0FBQTs7QUFFekQ7Ozs7O0dBS0c7QUFJSCxNQUFNLE9BQU8scUJBQXNCLFNBQVEsa0JBQWtCO0lBSDdEOztRQUtXLFVBQUssR0FBRyxRQUFRLENBQUUsR0FBRyxFQUFFLENBQzlCLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQyxLQUFLLElBQUksRUFBRSxDQUM3QixDQUFDO0tBRUg7K0dBTlkscUJBQXFCO21HQUFyQixxQkFBcUIsMkVBRnZCLGtEQUFrRDs7NEZBRWhELHFCQUFxQjtrQkFIakMsU0FBUzttQkFBQztvQkFDVCxRQUFRLEVBQUMsa0RBQWtEO2lCQUM1RCIsInNvdXJjZXNDb250ZW50IjpbIlxuaW1wb3J0IHtDb21wb25lbnQsIGNvbXB1dGVkfSBmcm9tIFwiQGFuZ3VsYXIvY29yZVwiXG5pbXBvcnQge0Jhc2VHcm91cENvbXBvbmVudH0gZnJvbSBcIi4vYmFzZS5ncm91cC5jb21wb25lbnRcIlxuXG4vKipcbiAqIFRoaXMgY29tcG9uZW50IHdpbGwgYmUgdXNlZCBhcyB0aGUgZGVmYXVsdCBjb21wb25lbnQgd2hlbiByZW5kZXJpbmcgZ3JvdXBzLCBpZiB5b3UgZG8gbm90IHByb3ZpZGUgYSBzcGVjaWZpYyBgY29tcG9uZW50YCBtYXBwaW5nXG4gKiBmb3IgYSBnaXZlbiBncm91cCB0eXBlIGluIHlvdXIgdmlldy4gSXQgd2lsbCBhdHRlbXB0IHRvIHdyaXRlIHRoZSBncm91cCdzIGBsYWJlbGAgcHJvcGVydHkgaW50byB0aGUgdGVtcGxhdGUsIG9yIHdpbGwgdXNlIGFuXG4gKiBlbXB0eSBzdHJpbmcgaWYgdGhhdCBpcyBub3QgZGVmaW5lZC5cbiAqIEBncm91cCBDb21wb25lbnRzXG4gKi9cbkBDb21wb25lbnQoe1xuICB0ZW1wbGF0ZTpgPGRpdiBjbGFzcz1cImp0ay1kZWZhdWx0LWdyb3VwXCI+e3tsYWJlbCgpfX08L2Rpdj5gXG59KVxuZXhwb3J0IGNsYXNzIERlZmF1bHRHcm91cENvbXBvbmVudCBleHRlbmRzIEJhc2VHcm91cENvbXBvbmVudCB7XG5cbiAgcmVhZG9ubHkgbGFiZWwgPSBjb21wdXRlZCggKCkgPT5cbiAgICB0aGlzLm9ialNpZ25hbCgpLmxhYmVsIHx8IFwiXCJcbiAgKTtcblxufVxuIl19
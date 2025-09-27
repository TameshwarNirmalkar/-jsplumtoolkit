import { BaseGroupComponent } from "./base.group.component";
import * as i0 from "@angular/core";
/**
 * This component will be used as the default component when rendering groups, if you do not provide a specific `component` mapping
 * for a given group type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
export declare class DefaultGroupComponent extends BaseGroupComponent {
    readonly label: import("@angular/core").Signal<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DefaultGroupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DefaultGroupComponent, "ng-component", never, {}, {}, never, never, false, never>;
}

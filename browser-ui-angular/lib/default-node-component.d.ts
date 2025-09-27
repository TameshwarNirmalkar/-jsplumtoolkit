import { BaseNodeComponent } from "./base.node.component";
import * as i0 from "@angular/core";
/**
 * This component will be used as the default component when rendering nodes, if you do not provide a specific `component` mapping
 * for a given node type in your view. It will attempt to write the group's `label` property into the template, or will use an
 * empty string if that is not defined.
 * @group Components
 */
export declare class DefaultNodeComponent extends BaseNodeComponent {
    readonly label: import("@angular/core").Signal<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DefaultNodeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DefaultNodeComponent, "ng-component", never, {}, {}, never, never, false, never>;
}

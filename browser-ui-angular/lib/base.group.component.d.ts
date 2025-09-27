import { Group, ObjectData } from "@jsplumbtoolkit/browser-ui";
import { BaseVertexComponent } from "./base.vertex.component";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Groups. Your Group components should extend this class.
 * @group Components
 */
export declare abstract class BaseGroupComponent extends BaseVertexComponent<Group> {
    /**
     * Gets the node that this component represents.
     */
    getGroup(): Group;
    /**
     * @internal
     */
    _getVertex(): Group;
    /**
     * Shortcut method to update the current data backing this Group, for convenience.
     * @param data
     */
    updateGroup(data: ObjectData): void;
    /**
     * Shortcut method to remove the Group (and therefore this whole component)
     */
    removeGroup(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BaseGroupComponent, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BaseGroupComponent>;
}

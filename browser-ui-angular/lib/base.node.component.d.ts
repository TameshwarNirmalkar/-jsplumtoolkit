import { Node, ObjectData } from "@jsplumbtoolkit/browser-ui";
import { BaseVertexComponent } from "./base.vertex.component";
import * as i0 from "@angular/core";
/**
 * The base class for components that will be rendered as Nodes . Your node components should extend this class.
 * @group Components
 */
export declare abstract class BaseNodeComponent extends BaseVertexComponent<Node> {
    /**
     * Gets the node that this component represents.
     */
    getNode(): Node;
    /**
     * @internal
     */
    _getVertex(): Node;
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     */
    updateNode(data: ObjectData): void;
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     */
    removeNode(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BaseNodeComponent, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BaseNodeComponent>;
}

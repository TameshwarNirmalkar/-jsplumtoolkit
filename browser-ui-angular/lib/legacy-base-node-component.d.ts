import { JsPlumbToolkit, Vertex, Node, ObjectData, jsPlumbToolkitDOMElement, Surface } from "@jsplumbtoolkit/browser-ui";
import { ChangeDetectorRef } from "@angular/core";
import * as i0 from "@angular/core";
/**
 * The original base class for components that will be rendered as Nodes (or Groups). As of 6.60.0 this class is deprecated
 * and will not be available in 7.x.
 * @group Deprecated
 * @deprecated
 */
export declare abstract class LegacyBaseNodeComponent {
    toolkit: JsPlumbToolkit;
    surface: Surface;
    _el: jsPlumbToolkitDOMElement;
    modelObject: Vertex;
    /**
     * @internal
     */
    changeDetectorRef: ChangeDetectorRef;
    /**
     * Data object for the node
     * @public
     */
    obj: ObjectData;
    /**
     * Gets the node that this component represents.
     * @public
     */
    getNode(): Node;
    /**
     * Instructs the Toolkit to add a new port with the given data to the vertex this component represents.
     * @param type
     * @param data
     * @public
     */
    addNewPort(type: string, data: ObjectData): void;
    /**
     * Shortcut method to update the current data backing this node, for convenience.
     * @param data
     * @public
     */
    updateNode(data: ObjectData): void;
    /**
     * Shortcut method to remove the node (and therefore this whole component)
     * @public
     */
    removeNode(): void;
    /**
     * @internal
     */
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<LegacyBaseNodeComponent, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LegacyBaseNodeComponent>;
}

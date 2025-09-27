import { Surface } from "../browser-ui/surface";
import { Base, ObjectData } from "../core/model/graph";
import { EventManager } from "../ui-core/browser-ui-renderer/event-manager";
import { JsPlumbToolkit } from "../core/toolkit";
import { FieldInfo, InspectorOptions } from "./definitions";
import { OptimisticEventGenerator } from "../ui-core/util/event-generator";
/**
 * Assigned to an Inspector's container when the inspector is active.
 * @group CSS Classes
 * @category Inspector
 */
export declare const CLASS_INSPECTOR_ACTIVE = "jtk-inspector-active";
/**
 * Assigned to an Inspector's container when the inspector is inactive.
 * @group CSS Classes
 * @category Inspector
 */
export declare const CLASS_INSPECTOR_INACTIVE = "jtk-inspector-inactive";
/**
 * Assigned to an Inspector's container element.
 * @group CSS Classes
 * @category Inspector
 */
export declare const CLASS_INSPECTOR = "jtk-inspector";
/**
 * @internal
 */
export declare const CLASS_NODE_INSPECTOR = "jtk-node-inspector";
/**
 * @internal
 */
export declare const CLASS_EDGE_INSPECTOR = "jtk-edge-inspector";
/**
 * @internal
 */
export declare const CLASS_EMPTY_INSPECTOR = "jtk-empty-inspector";
/**
 * Assigned to the close button that is added when `showCloseButton` is set to true.
 * @group CSS Classes
 * @category Inspector
 */
export declare const CLASS_INSPECTOR_CLOSE = "jtk-inspector-close";
/**
 * Offers a simple means to inspect and change the values in some object or set of objects.
 * @group Components
 * @category Inspector
 */
export declare class Inspector extends OptimisticEventGenerator {
    container: HTMLElement;
    surface: Surface;
    toolkit: JsPlumbToolkit;
    eventManager: EventManager;
    _multipleSelections: boolean;
    protected _eventsSuspended: boolean;
    private _pendingUpdates;
    private showCloseButton;
    private autoCommit;
    private doNotWriteBlankNewValues;
    private renderEmptyContainer;
    private refresh;
    private afterUpdate?;
    protected _resetting: boolean;
    protected _fieldMap: Map<string, FieldInfo>;
    current: Array<Base>;
    _currentCommonData: ObjectData;
    _filter: (b: Base) => boolean;
    constructor(options: InspectorOptions);
    private _bindEvents;
    protected _recomputeCommonData(): void;
    private __filterEmptyStrings;
    /**
     * Write the changes to the toolkit.
     * @param updates
     * @internal
     */
    private _persistChanges;
    /**
     * Either write the changes to the toolkit or store them in the list of pending updates, depending on
     * the autoCommit flag.
     * @param updates
     * @internal
     */
    private _updateCurrent;
    reset(doNotRenderEmptyContainer: boolean): void;
    private _destroy;
    private _injectCloseButton;
    _remove(obj: Base): void;
    private _recomputeAndApply;
    private _edit;
    /**
     * For subclasses/wrapper classes to use.
     * @param key
     * @param value
     * @public
     */
    setValue(key: string, value: any): void;
    /**
     * Gets the current value for the given key, may be null.
     * @param key
     */
    getValue(key: string): string;
    onChange(fn: (data: ObjectData) => any): void;
    /**
     * Persist any pending updates to the toolkit, then clear the list of pending updates. Returns the count of
     * the number of changes made.
     * @public
     */
    persist(): number;
    /**
     * Returns whether or not there are unsaved changes.
     * @public
     */
    hasPendingChanges(): boolean;
}

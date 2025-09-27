import { Decorator, IDecorator } from "./decorators";
import { Surface } from "./surface";
import { BrowserElement } from "../ui-core/browser-ui-renderer/util";
/**
 * A spec for a Decorator in "full" format, ie consisting of its `type`, an `options` object and an optional ID.
 */
export type FullDecoratorSpec = {
    type: string;
    options: Record<string, any>;
    id?: string;
};
/**
 * A spec for a Decorator - either in "full" format or just as the Decorator's name.
 */
export type DecoratorSpec = string | FullDecoratorSpec;
/**
 * @internal
 * @param dlist
 * @param adapter
 * @param container
 */
export declare function _initialiseDecorators(dlist: Array<DecoratorSpec | Decorator | IDecorator<BrowserElement>>, adapter: Surface, container: BrowserElement): Array<Decorator>;

import { Endpoint } from "./endpoint";
import { AnchorPlacement, Orientation } from "../factory/definitions";
import { EndpointRepresentation } from "./endpoint-representation";
export declare const EndpointFactory: {
    get: (ep: Endpoint<any>, name: string, params: any) => EndpointRepresentation<any>;
    clone: <C>(epr: EndpointRepresentation<C>) => EndpointRepresentation<C>;
    compute: <T>(endpoint: EndpointRepresentation<T>, anchorPoint: AnchorPlacement, orientation: Orientation, endpointStyle: any) => T;
};

import { Face, LightweightContinuousAnchor } from "./definitions";
/**
 *
 * @param a
 * @internal
 */
export declare function getDefaultFace(a: LightweightContinuousAnchor): Face;
/**
 * @internal
 * @param a
 * @param face
 * @private
 */
export declare function _isFaceAvailable(a: LightweightContinuousAnchor, face: Face): boolean;
/**
 *
 * @param a
 * @param edge
 * @internal
 */
export declare function isEdgeSupported(a: LightweightContinuousAnchor, edge: Face): boolean;
export declare function _createContinuousAnchor(type: string, faces: Array<Face>, params: Record<string, any>): LightweightContinuousAnchor;
export declare const namedContinuousValues: {
    Continuous: {
        faces: string[];
    };
    ContinuousTop: {
        faces: string[];
    };
    ContinuousRight: {
        faces: string[];
    };
    ContinuousBottom: {
        faces: string[];
    };
    ContinuousLeft: {
        faces: string[];
    };
    ContinuousLeftRight: {
        faces: string[];
    };
    ContinuousTopBottom: {
        faces: string[];
    };
};

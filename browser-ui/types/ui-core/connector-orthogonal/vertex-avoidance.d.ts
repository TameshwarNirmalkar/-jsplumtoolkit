import { ViewportElement } from "../core/viewport";
import { IOrthogonalConnector, OrthogonalSegment } from "./definitions";
/**
 * @internal
 * @param segments
 * @param sourceInfo
 * @param vertexPadding
 */
export declare function sourceVertexAvoidance(segments: Array<OrthogonalSegment>, sourceInfo: ViewportElement<any>, vertexPadding: number): boolean;
/**
 * @internal
 * @param segments
 * @param targetInfo
 * @param vertexPadding
 */
export declare function targetVertexAvoidance(segments: Array<OrthogonalSegment>, targetInfo: ViewportElement<any>, vertexPadding: number): boolean;
/**
 * @internal
 * @param oc
 * @param segments
 * @param sourceInfo
 * @param targetInfo
 * @param targetFirst
 */
export declare function vertexAvoidance(oc: IOrthogonalConnector, segments: Array<OrthogonalSegment>, sourceInfo: ViewportElement<any>, targetInfo: ViewportElement<any>, targetFirst: boolean): {
    sourceAdjusted: boolean;
    targetAdjusted: boolean;
    segments: Array<OrthogonalSegment>;
};

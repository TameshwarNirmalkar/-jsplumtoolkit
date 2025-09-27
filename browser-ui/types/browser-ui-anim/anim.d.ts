import { PathTransport, PathTransportListener } from './path-transport';
import { Connection } from "../ui-core/core/connector/connection-impl";
import { OverlaySpec } from "../ui-core/common/overlay";
import { EventGenerator, OptimisticEventGenerator } from "../ui-core/util/event-generator";
import { Surface } from "../browser-ui/surface";
import { Edge, Group, Vertex, Node } from "../core/model/graph";
import { Path } from "../core/model/path";
/**
 * Assigned to the element that is the source of a path traversal animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_SOURCE = "jtk-animate-source";
/**
 * Assigned to the element that is the target of a path traversal animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_TARGET = "jtk-animate-target";
/**
 * Assigned to an element that a path traversal is currently passing through. The class is removed once the path traversal
 * moves to the next edge, or finishes.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_VERTEX_TRAVERSING = "jtk-animate-node-traversing";
/**
 * Assigned to an edge that a path traversal is currently travelling along. The class is removed once the path traversal
 * moves to the next vertex, or finishes.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_EDGE_TRAVERSING = "jtk-animate-edge-traversing";
/**
 * Assigned to all elements that will be traversed by a path traversal. The class is removed at the end of the animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_VERTEX_TRAVERSABLE = "jtk-animate-node-traversable";
/**
 * Assigned to all edges that will be travelled along by a path traversal. The class is removed at the end of the animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_EDGE_TRAVERSABLE = "jtk-animate-edge-traversable";
/**
 * Assigned to an element that has been traversed by a path traversal. The class is removed at the end of the animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_VERTEX_TRAVERSED = "jtk-animate-node-traversed";
/**
 * Assigned to an edge that has been traversed by a path traversal. The class is removed at the end of the animation.
 * @group CSS Classes
 * @category Path animation
 */
export declare const CLASS_JTK_ANIMATE_EDGE_TRAVERSED = "jtk-animate-edge-traversed";
/**
 * The phases of an overlay path animation.
 * @public
 */
export declare enum AnimationPhases {
    INITIALIZED = "INITIALIZED",
    TRAVERSING_START = "TRAVERSING_START",
    TRAVERSING_EDGE = "TRAVERSING_EDGE",
    TRAVERSING_END = "TRAVERSING_END",
    CANCELLED = "CANCELLED",
    FINISHED = "FINISHED"
}
export type AnimationPhase = keyof typeof AnimationPhases;
/**
 * Fired at the start of an animated path traversal.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_START_OVERLAY_ANIMATION = "startOverlayAnimation";
/**
 * Fired at the end of an animated path traversal.
 * @group Events
 * @category UI Events
 */
export declare const EVENT_END_OVERLAY_ANIMATION = "endOverlayAnimation";
/**
 * Fired when entering a vertex during a path traversal
 * @group Events
 * @category UI Events
 */
export declare const EVENT_START_NODE_TRAVERSAL = "startNodeTraversal";
/**
 * Fired when exiting a vertex during a path traversal
 * @group Events
 * @category UI Events
 */
export declare const EVENT_END_NODE_TRAVERSAL = "endNodeTraversal";
/**
 * Available animation events.
 * @public
 */
export type AnimationEvent = typeof EVENT_START_OVERLAY_ANIMATION | typeof EVENT_END_OVERLAY_ANIMATION | typeof EVENT_START_NODE_TRAVERSAL | typeof EVENT_END_NODE_TRAVERSAL;
/**
 * The type defining the object that is passed to all events fired by the `tracePath` method.
 */
export type AnimationEventCallbackParams = {
    connection: Connection<Element>;
    harness: ConnectionOverlayAnimator;
    element?: Element;
};
/**
 * Options for animating an overlay along an edge
 */
export interface OverlayAnimationOptions {
    /**
     * Defaults to true, meaning traverse from the source to the target.
     */
    forwards?: boolean;
    /**
     * How long, in milliseconds, to dwell on the source before beginning to move. Defaults to 350ms.
     */
    dwell?: number;
    /**
     * How fast to travel, in pixels per second. Defaults to 100.
     */
    speed?: number;
    /**
     * Time between frames. Defaults to 30ms.
     */
    rate?: number;
    /**
     * Optional set of event listeners.
     */
    events?: Record<string, (p: AnimationEventCallbackParams) => any>;
    /**
     * If true, the animation starts in a paused state.
     */
    paused?: boolean;
}
/**
 * Definition of the control surface for a specific segment in the tracePath method.
 */
export type ConnectionOverlayAnimator = {
    eventGenerator: EventGenerator;
    play: () => any;
    pause: () => any;
    cancel: () => any;
    connection: Connection<Element>;
};
/**
 * SurfaceAnimator offers a few methods for animating parts of a Surface widget:
 *
 * - animateToPosition animates some vertex to a new position
 * - tracePath  animates an overlay along the path from some vertex to some other vertex
 * - traceEdge animates an overlay along one edge
 */
export declare class SurfaceAnimator extends OptimisticEventGenerator {
    surface: Surface;
    constructor(surface: Surface);
    /**
     * Animate the given vertex to the given [x,y] location.
     * @param el
     * @param x
     * @param y
     * @param animateOptions
     */
    animateToPosition(el: Node | Group | string | Element, x: number, y: number, animateOptions?: {
        duration?: number;
        start?: Function;
        step?: Function;
        complete?: Function;
    }): void;
    /**
     * Traces an overlay along an edge.
     * @param params Overlay tracing options
     * @param params.edge Edge, or edge id, to trace the overlay along
     * @param params.overlay Definition of the overlay to trace along the edge.
     */
    traceEdge(params: {
        edge: Edge | string;
        overlay: OverlaySpec;
        options?: OverlayAnimationOptions;
        start?: Function;
        complete?: Function;
    }): void;
    /**
     * Traces an overlay along a path.
     * @param params Path tracing options
     * @param params.path The path to trace. Provide this, or provide `source` and `target`
     * @param params.overlay Definition of the overlay to trace along the path
     * @param params.source Source vertex to trace Path from. Provide this and `target`, or `path`.
     * @param params.target Target vertex to trace Path to. Provide this and `source`, or `path`.
     * @param params.options Options for the animation.
     * @param params.paused If true, the animation will start in a paused state.
     * @param params.listener Optional listener for events.
     */
    tracePath(params: {
        path?: Path;
        source?: Vertex | string;
        target: Vertex | string;
        options?: OverlayAnimationOptions;
        overlay: OverlaySpec;
        paused?: boolean;
        listener?: PathTransportListener;
    }): PathTransport;
}

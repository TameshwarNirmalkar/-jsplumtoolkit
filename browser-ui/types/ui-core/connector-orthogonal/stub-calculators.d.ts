import { ConnectorComputeParams, PaintGeometry } from "../core/connector/abstract-connector";
type StubCalculator = (paintInfo: PaintGeometry, alwaysRespectStubs: boolean) => number[];
/**
 * @internal
 */
export declare const stubCalculators: Map<string, StubCalculator>;
/**
 * @internal
 */
export declare const lineCalculators: Map<string, (p: PaintGeometry, params: ConnectorComputeParams, axis: string, startStub: number, otherStartStub: number, endStub: number, otherEndStub: number, midx: number, midy: number, idx: number, maxStub: number) => number[][]>;
export {};

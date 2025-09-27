/**
 * Orthogonal connector. Use `OrthogonalConnector.type` in preference to `CONNECTOR_TYPE_ORTHOGONAL` to avoid tree
 * shaking issues. This connector is a `StraightConnector` with `constrain:STRAIGHT_CONNECTOR_CONSTRAIN_ORTHOGONAL` specified.
 * @group Connectors
 * @category Orthogonal
 */
export declare class OrthogonalConnector {
    static type: string;
}

export * from "./orthogonal-editor";
/**
 * Register the orthogonal editor with the connector editors modules. In
 * certain setups, for instance a React app, you need to do this in order to
 * ensure the orthogonal editor code is included.
 * @group Factory Methods
 */
export declare function initializeOrthogonalConnectorEditors(): void;

import { ChangeDetectorRef, ElementRef, OnInit } from '@angular/core';
import { Surface, ControlsComponentButtons } from '@jsplumbtoolkit/browser-ui';
import { jsPlumbService } from './jsplumbtoolkit-service';
import * as i0 from "@angular/core";
/**
 * This component was written for the JsPlumb demonstration applications. We've included it in JsPlumb's
 * angular integration as it may provide a useful base on which to build your own. Out of the box this is "production ready",
 * but it does assume that either you're including the `jsplumbtoolkit-controls.css` stylesheet in your cascade,
 * or you've pulled out the relevant styles from that stylesheet. Also note that the default prompt for users when they
 * press the 'clear' button is in English, as are the button tooltips.
 * @group Components
 */
export declare class ControlsComponent implements OnInit {
    private el;
    private $jsplumb;
    private cdr;
    undoRedo: boolean;
    zoomToExtents: boolean;
    clear: boolean;
    surfaceId?: string;
    clearMessage: string;
    buttons: ControlsComponentButtons;
    orientation: string;
    modeButtons: ControlsComponentButtons;
    otherButtons: ControlsComponentButtons;
    surface: Surface;
    showPanButton: boolean;
    showLassoButton: boolean;
    constructor(el: ElementRef, $jsplumb: jsPlumbService, cdr: ChangeDetectorRef);
    ngOnInit(): void;
    getNativeElement(component: any): any;
    panMode(): void;
    selectMode(): void;
    zoomToFit(): void;
    undo(): void;
    redo(): void;
    doClear(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ControlsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ControlsComponent, "jsplumb-controls", never, { "undoRedo": { "alias": "undoRedo"; "required": false; }; "zoomToExtents": { "alias": "zoomToExtents"; "required": false; }; "clear": { "alias": "clear"; "required": false; }; "surfaceId": { "alias": "surfaceId"; "required": false; }; "clearMessage": { "alias": "clearMessage"; "required": false; }; "buttons": { "alias": "buttons"; "required": false; }; "orientation": { "alias": "orientation"; "required": false; }; }, {}, never, never, false, never>;
}

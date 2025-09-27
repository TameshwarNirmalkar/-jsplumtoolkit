import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { jsPlumbService } from "./jsplumbtoolkit-service";
import { MiniviewComponent } from "./miniview-component";
import { SurfaceComponent } from "./surface-component";
import { DragDropComponent } from "./drop-component";
import { SurfaceDropComponent } from "./surface-drop-component";
import { ShapeLibraryPaletteComponent } from "./shape.library.palette.component";
import { ShapeLibraryComponent } from "./shape.library.component";
import { ControlsComponent } from "./controls-component";
import { EdgeTypePickerComponent } from "./edge.type.picker.component";
import { DefaultGroupComponent } from "./default-group-component";
import { DefaultNodeComponent } from "./default-node-component";
import { LegacyBasePortComponent } from "./legacy-base-port-component";
import { BasePortComponent } from "./base.port.component";
import { ExportControlsComponent } from "./export-controls-component";
import * as i0 from "@angular/core";
/**
 * Angular module.  You should import this module to your app.
 * @group Modules
 */
export class jsPlumbToolkitModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, declarations: [BasePortComponent,
            LegacyBasePortComponent,
            MiniviewComponent,
            SurfaceComponent,
            DragDropComponent,
            SurfaceDropComponent,
            ShapeLibraryPaletteComponent,
            ShapeLibraryComponent,
            ControlsComponent,
            ExportControlsComponent,
            EdgeTypePickerComponent,
            DefaultNodeComponent,
            DefaultGroupComponent], imports: [CommonModule], exports: [MiniviewComponent,
            SurfaceComponent,
            DragDropComponent,
            SurfaceDropComponent,
            ShapeLibraryComponent,
            ShapeLibraryPaletteComponent,
            ControlsComponent,
            ExportControlsComponent,
            EdgeTypePickerComponent] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, providers: [jsPlumbService], imports: [CommonModule] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.2.12", ngImport: i0, type: jsPlumbToolkitModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [
                        CommonModule
                    ],
                    providers: [jsPlumbService],
                    declarations: [
                        BasePortComponent,
                        LegacyBasePortComponent,
                        MiniviewComponent,
                        SurfaceComponent,
                        DragDropComponent,
                        SurfaceDropComponent,
                        ShapeLibraryPaletteComponent,
                        ShapeLibraryComponent,
                        ControlsComponent,
                        ExportControlsComponent,
                        EdgeTypePickerComponent,
                        DefaultNodeComponent,
                        DefaultGroupComponent
                    ],
                    exports: [
                        MiniviewComponent,
                        SurfaceComponent,
                        DragDropComponent,
                        SurfaceDropComponent,
                        ShapeLibraryComponent,
                        ShapeLibraryPaletteComponent,
                        ControlsComponent,
                        ExportControlsComponent,
                        EdgeTypePickerComponent
                    ]
                }]
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJvd3Nlci11aS1hbmd1bGFyLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL2pzcGx1bWJ0b29sa2l0L2Jyb3dzZXItdWktYW5ndWxhci9zcmMvbGliL2Jyb3dzZXItdWktYW5ndWxhci5tb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUN6QyxPQUFPLEVBQUUsWUFBWSxFQUFFLE1BQU0saUJBQWlCLENBQUM7QUFFL0MsT0FBTyxFQUFDLGNBQWMsRUFBQyxNQUFNLDBCQUEwQixDQUFBO0FBQ3ZELE9BQU8sRUFBQyxpQkFBaUIsRUFBQyxNQUFNLHNCQUFzQixDQUFBO0FBQ3RELE9BQU8sRUFBQyxnQkFBZ0IsRUFBQyxNQUFNLHFCQUFxQixDQUFBO0FBQ3BELE9BQU8sRUFBQyxpQkFBaUIsRUFBQyxNQUFNLGtCQUFrQixDQUFBO0FBQ2xELE9BQU8sRUFBQyxvQkFBb0IsRUFBQyxNQUFNLDBCQUEwQixDQUFBO0FBQzdELE9BQU8sRUFBQyw0QkFBNEIsRUFBQyxNQUFNLG1DQUFtQyxDQUFBO0FBQzlFLE9BQU8sRUFBQyxxQkFBcUIsRUFBQyxNQUFNLDJCQUEyQixDQUFBO0FBQy9ELE9BQU8sRUFBQyxpQkFBaUIsRUFBQyxNQUFNLHNCQUFzQixDQUFBO0FBQ3RELE9BQU8sRUFBQyx1QkFBdUIsRUFBQyxNQUFNLDhCQUE4QixDQUFBO0FBQ3BFLE9BQU8sRUFBQyxxQkFBcUIsRUFBQyxNQUFNLDJCQUEyQixDQUFBO0FBQy9ELE9BQU8sRUFBQyxvQkFBb0IsRUFBQyxNQUFNLDBCQUEwQixDQUFBO0FBQzdELE9BQU8sRUFBQyx1QkFBdUIsRUFBQyxNQUFNLDhCQUE4QixDQUFBO0FBQ3BFLE9BQU8sRUFBQyxpQkFBaUIsRUFBQyxNQUFNLHVCQUF1QixDQUFBO0FBQ3ZELE9BQU8sRUFBQyx1QkFBdUIsRUFBQyxNQUFNLDZCQUE2QixDQUFBOztBQUduRTs7O0dBR0c7QUFpQ0gsTUFBTSxPQUFPLG9CQUFvQjsrR0FBcEIsb0JBQW9CO2dIQUFwQixvQkFBb0IsaUJBMUI3QixpQkFBaUI7WUFDakIsdUJBQXVCO1lBQ3ZCLGlCQUFpQjtZQUNqQixnQkFBZ0I7WUFDaEIsaUJBQWlCO1lBQ2pCLG9CQUFvQjtZQUNwQiw0QkFBNEI7WUFDNUIscUJBQXFCO1lBQ3JCLGlCQUFpQjtZQUNqQix1QkFBdUI7WUFDdkIsdUJBQXVCO1lBQ3ZCLG9CQUFvQjtZQUNwQixxQkFBcUIsYUFoQnJCLFlBQVksYUFtQlosaUJBQWlCO1lBQ2pCLGdCQUFnQjtZQUNoQixpQkFBaUI7WUFDakIsb0JBQW9CO1lBQ3BCLHFCQUFxQjtZQUNyQiw0QkFBNEI7WUFDNUIsaUJBQWlCO1lBQ2pCLHVCQUF1QjtZQUN2Qix1QkFBdUI7Z0hBR2Qsb0JBQW9CLGFBNUJwQixDQUFFLGNBQWMsQ0FBRSxZQUYzQixZQUFZOzs0RkE4Qkgsb0JBQW9CO2tCQWhDaEMsUUFBUTttQkFBQztvQkFDUixPQUFPLEVBQUM7d0JBQ04sWUFBWTtxQkFDYjtvQkFDRCxTQUFTLEVBQUUsQ0FBRSxjQUFjLENBQUU7b0JBQzdCLFlBQVksRUFBRTt3QkFDWixpQkFBaUI7d0JBQ2pCLHVCQUF1Qjt3QkFDdkIsaUJBQWlCO3dCQUNqQixnQkFBZ0I7d0JBQ2hCLGlCQUFpQjt3QkFDakIsb0JBQW9CO3dCQUNwQiw0QkFBNEI7d0JBQzVCLHFCQUFxQjt3QkFDckIsaUJBQWlCO3dCQUNqQix1QkFBdUI7d0JBQ3ZCLHVCQUF1Qjt3QkFDdkIsb0JBQW9CO3dCQUNwQixxQkFBcUI7cUJBQ3RCO29CQUNELE9BQU8sRUFBSzt3QkFDVixpQkFBaUI7d0JBQ2pCLGdCQUFnQjt3QkFDaEIsaUJBQWlCO3dCQUNqQixvQkFBb0I7d0JBQ3BCLHFCQUFxQjt3QkFDckIsNEJBQTRCO3dCQUM1QixpQkFBaUI7d0JBQ2pCLHVCQUF1Qjt3QkFDdkIsdUJBQXVCO3FCQUN4QjtpQkFDRiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5nTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xuXG5pbXBvcnQge2pzUGx1bWJTZXJ2aWNlfSBmcm9tIFwiLi9qc3BsdW1idG9vbGtpdC1zZXJ2aWNlXCJcbmltcG9ydCB7TWluaXZpZXdDb21wb25lbnR9IGZyb20gXCIuL21pbml2aWV3LWNvbXBvbmVudFwiXG5pbXBvcnQge1N1cmZhY2VDb21wb25lbnR9IGZyb20gXCIuL3N1cmZhY2UtY29tcG9uZW50XCJcbmltcG9ydCB7RHJhZ0Ryb3BDb21wb25lbnR9IGZyb20gXCIuL2Ryb3AtY29tcG9uZW50XCJcbmltcG9ydCB7U3VyZmFjZURyb3BDb21wb25lbnR9IGZyb20gXCIuL3N1cmZhY2UtZHJvcC1jb21wb25lbnRcIlxuaW1wb3J0IHtTaGFwZUxpYnJhcnlQYWxldHRlQ29tcG9uZW50fSBmcm9tIFwiLi9zaGFwZS5saWJyYXJ5LnBhbGV0dGUuY29tcG9uZW50XCJcbmltcG9ydCB7U2hhcGVMaWJyYXJ5Q29tcG9uZW50fSBmcm9tIFwiLi9zaGFwZS5saWJyYXJ5LmNvbXBvbmVudFwiXG5pbXBvcnQge0NvbnRyb2xzQ29tcG9uZW50fSBmcm9tIFwiLi9jb250cm9scy1jb21wb25lbnRcIlxuaW1wb3J0IHtFZGdlVHlwZVBpY2tlckNvbXBvbmVudH0gZnJvbSBcIi4vZWRnZS50eXBlLnBpY2tlci5jb21wb25lbnRcIlxuaW1wb3J0IHtEZWZhdWx0R3JvdXBDb21wb25lbnR9IGZyb20gXCIuL2RlZmF1bHQtZ3JvdXAtY29tcG9uZW50XCJcbmltcG9ydCB7RGVmYXVsdE5vZGVDb21wb25lbnR9IGZyb20gXCIuL2RlZmF1bHQtbm9kZS1jb21wb25lbnRcIlxuaW1wb3J0IHtMZWdhY3lCYXNlUG9ydENvbXBvbmVudH0gZnJvbSBcIi4vbGVnYWN5LWJhc2UtcG9ydC1jb21wb25lbnRcIlxuaW1wb3J0IHtCYXNlUG9ydENvbXBvbmVudH0gZnJvbSBcIi4vYmFzZS5wb3J0LmNvbXBvbmVudFwiXG5pbXBvcnQge0V4cG9ydENvbnRyb2xzQ29tcG9uZW50fSBmcm9tIFwiLi9leHBvcnQtY29udHJvbHMtY29tcG9uZW50XCJcblxuXG4vKipcbiAqIEFuZ3VsYXIgbW9kdWxlLiAgWW91IHNob3VsZCBpbXBvcnQgdGhpcyBtb2R1bGUgdG8geW91ciBhcHAuXG4gKiBAZ3JvdXAgTW9kdWxlc1xuICovXG5ATmdNb2R1bGUoe1xuICBpbXBvcnRzOltcbiAgICBDb21tb25Nb2R1bGVcbiAgXSxcbiAgcHJvdmlkZXJzOiBbIGpzUGx1bWJTZXJ2aWNlIF0sXG4gIGRlY2xhcmF0aW9uczogW1xuICAgIEJhc2VQb3J0Q29tcG9uZW50LFxuICAgIExlZ2FjeUJhc2VQb3J0Q29tcG9uZW50LFxuICAgIE1pbml2aWV3Q29tcG9uZW50LFxuICAgIFN1cmZhY2VDb21wb25lbnQsXG4gICAgRHJhZ0Ryb3BDb21wb25lbnQsXG4gICAgU3VyZmFjZURyb3BDb21wb25lbnQsXG4gICAgU2hhcGVMaWJyYXJ5UGFsZXR0ZUNvbXBvbmVudCxcbiAgICBTaGFwZUxpYnJhcnlDb21wb25lbnQsXG4gICAgQ29udHJvbHNDb21wb25lbnQsXG4gICAgRXhwb3J0Q29udHJvbHNDb21wb25lbnQsXG4gICAgRWRnZVR5cGVQaWNrZXJDb21wb25lbnQsXG4gICAgRGVmYXVsdE5vZGVDb21wb25lbnQsXG4gICAgRGVmYXVsdEdyb3VwQ29tcG9uZW50XG4gIF0sXG4gIGV4cG9ydHM6ICAgIFtcbiAgICBNaW5pdmlld0NvbXBvbmVudCxcbiAgICBTdXJmYWNlQ29tcG9uZW50LFxuICAgIERyYWdEcm9wQ29tcG9uZW50LFxuICAgIFN1cmZhY2VEcm9wQ29tcG9uZW50LFxuICAgIFNoYXBlTGlicmFyeUNvbXBvbmVudCxcbiAgICBTaGFwZUxpYnJhcnlQYWxldHRlQ29tcG9uZW50LFxuICAgIENvbnRyb2xzQ29tcG9uZW50LFxuICAgIEV4cG9ydENvbnRyb2xzQ29tcG9uZW50LFxuICAgIEVkZ2VUeXBlUGlja2VyQ29tcG9uZW50XG4gIF1cbn0pXG5leHBvcnQgY2xhc3MganNQbHVtYlRvb2xraXRNb2R1bGUgeyB9XG4iXX0=
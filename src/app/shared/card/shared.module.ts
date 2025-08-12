import { NgModule } from "@angular/core";
import { CardComponent } from "./card.component";

@NgModule({
    // I'm declaring it and I'm then telling Angular
    // that it should be available to any other modules
    // that use the shared module.
    declarations: [CardComponent],
    exports: [CardComponent]
})
export class SharedModule {}
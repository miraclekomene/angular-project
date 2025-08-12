import { NgModule } from '@angular/core'
// the BrowserModule,
// which is imported from @angular/platform-browser.provides a collection of things
// that are needed by every Angular app
// in order to run correctly.
// This includes some generally helpful directives
// that might be used in your application,
// but also some other crucial features
// every application needs access to.
import { BrowserModule } from '@angular/platform-browser'//it also includes pipes like the date pipes

import { AppComponent } from './app.component'
import { HeaderComponent } from './header/header.component'
import { UserComponent } from './user/user.component'
// import { TasksComponent } from './tasks/tasks.component'
// import { CardComponent } from './shared/card/card.component'
// import { TaskComponent } from './tasks/task/task.component'
// import { NewTaskComponent } from './tasks/new-task/new-task.component'
import { SharedModule } from './shared/card/shared.module'
import { TasksModule } from './tasks/tasks.module'

@NgModule({
    // a declarations array to its configuration,
    // because it's that array where you will declare
    // and register all the components, for example,
    // that need to work together.
    declarations: [
        AppComponent, 
        HeaderComponent, 
        UserComponent, 
        // CardComponent, 
        // TasksComponent, 
        // TaskComponent, 
        // NewTaskComponent
    ],//the declaration for none standalone component
    bootstrap: [AppComponent], //the AppComponent here is used as the root component 
    // the imports array is not just used for enabling standalone components but also for including 
    // other modules that are needed by the components declared in this module.
    // imports: [BrowserModule, UserComponent, TasksComponent] // the import for standalone component
    // imports: [BrowserModule, FormsModule, SharedModule, TasksModule],
    imports: [BrowserModule, SharedModule, TasksModule],



})
export class AppModule {}
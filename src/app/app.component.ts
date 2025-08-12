import { Component } from '@angular/core';
// import { NgFor, NgIf } from '@angular/common'

// import { HeaderComponent } from './header/header.component';
// import { UserComponent } from "./user/user.component";
// import { TasksComponent } from './tasks/tasks.component';
import { DUMMY_USERS } from "./dummy-users";

@Component({
  selector: 'app-root',
  //standalone: true, // removing the standalone is still the same thing as false

  // imports: [HeaderComponent, UserComponent, TasksComponent, NgFor, NgIf],
  // imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  users = DUMMY_USERS;
  // selectedUserId = 'u1';
  selectedUserId?:string;

  
  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId )!;
  }
  

  onSelectUser(id: string){
    // console.log('User selected'+ id);
    this.selectedUserId = id;
  }
  // title = 'angular-project';

}

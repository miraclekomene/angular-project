// import { Component, Input, Output, EventEmitter, output } from '@angular/core';
import { Component, Input, Output, EventEmitter } from '@angular/core';
// using the "type" keyword here specify that we are importing the type definition
import { type User } from './user.model'
// import { CardComponent } from "../shared/card/card.component";
// import { Component, computed, signal } from '@angular/core';

// import { DUMMY_USERS } from '../dummy-users';

// getting a random user from the "DUMMY_USERS" array
// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length)
// type User = {
//   id: string;
//   avatar: string;
//   name: string;
// }

// external: "user.model.ts" file
// OR
// internal: 
// interface User {
//   id: string;
//   avatar: string;
//   name: string;
// }

@Component({
  selector: 'app-user',
  // standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  // imports: [CardComponent]
})
export class UserComponent {
  // assign a typescipt dataType to the "avatar" by making it a string
  // "!" is another TypeScript feature,
  // which simply tells TypeScript that we know
  // that this will definitely be set to some value,
  // even though TypeScript can't see it in this code.
  // @Input({ required: true }) id!: string; 
  // @Input({ required: true }) avatar!: string; 
  // @Input({ required: true }) name!: string;
  @Input({ required: true }) user!: User;
  @Input({ required: true}) selected!: boolean;
  @Output() select = new EventEmitter<string>()
  // @Output() select = new EventEmitter<string>()
  // select = output<string>();

  // avatar = input.required<string>();
  // name = input.required<string>();  
  
  // selectedUsers = DUMMY_USERS[randomIndex];
  // The signal function will then process the selected user object in some way, 
  // possibly sending a notification or triggering some other action.
  // selectedUsers = signal(DUMMY_USERS[randomIndex]);
  // imagePath = computed(()=> "../users/" + this.selectedUsers().avatar)
  // imagePath = computed(() => {
  //   return "../users/" + this.avatar();
  // });

  get imagePath() {
    // The function returns a string that is a path to an image
    // The path is constructed by concatenating two parts:
    // 1. A base path: "../users/"
    // 2. The avatar of the currently selected user: this.selectedUsers.avatar
 
    return "../users/" + this.user.avatar
    // return "../users/" + this.selectedUsers.avatar
  }

  
  onSelectUser(){
    // console.log("clicked");
    // const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length)
    // // setting signal value
    // this.selectedUsers.set(DUMMY_USERS[randomIndex]);
    // // this.selectedUsers = DUMMY_USERS[randomIndex];
    this.select.emit(this.user.id);
  }
}

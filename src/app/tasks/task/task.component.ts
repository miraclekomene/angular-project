// import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Component, Input, inject } from '@angular/core';
import { type Task } from './task.model';
// import { CardComponent } from "../../shared/card/card.component";
// import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

// external: "task.model.ts" file
// OR
// internal:
// interface Task{
//   // id: number;
//   id: string;
//   userId: string;
//   title: string;
//   summary: string;
//   dueDate: string;
// }

@Component({
  selector: 'app-task',
  // standalone: true,
  // imports: [CardComponent, DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  // @Input() task: any;
  @Input({required : true}) task!: Task; //add exclamation mark(!) if it will always get a task
  // @Output() complete = new EventEmitter<string>()
  private tasksService = inject(TasksService);

  onCompleteTask(){
    // this.complete.emit(this.task.id);
    this.tasksService.removeTask(this.task.id);
  }
}

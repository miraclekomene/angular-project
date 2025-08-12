import { Component, Input } from '@angular/core';
// import { TaskComponent } from "./task/task.component";
// import { NewTaskComponent } from './new-task/new-task.component';
// import { type NewTaskData } from './task/task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  // standalone: true,
  // imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  // @Input() name?: string | undefined;
  @Input({required : true}) userId!: string; //required
  @Input({required : true}) name!: string;

  // isAddingTask : boolean = false; 
  // OR
  isAddingTask = false;

  // tasks = [
  //   {
  //     id: 't1',
  //     userId: 'u1',
  //     title: 'Master Angular',
  //     summary:
  //       'Learn all the basic and advanced features of Angular & how to apply them.',
  //     dueDate: '2025-12-31',
  //   },
  //   {
  //     id: 't2',
  //     userId: 'u3',
  //     title: 'Build first prototype',
  //     summary: 'Build a first prototype of the online shop website',
  //     dueDate: '2024-05-31',
  //   },
  //   {
  //     id: 't3',
  //     userId: 'u3',
  //     title: 'Prepare issue template',
  //     summary:
  //       'Prepare and describe an issue template which will help with project management',
  //     dueDate: '2024-06-15',
  //   },
  // ]
  // OR
  // Externally e.g tasks.component.ts then use the code below
  // private taskService = new TaskService();

  constructor(private tasksService: TasksService) {//dependency injection "tasksService: TaskService"
    // you "tell" Angular which type of value you need and Angular creates it and provides it as an argument
    // this.tasks = this.taskService.getTasks(this.userId);
  }
  
  get selectUserTasks() {
    // check if userId === this.id
    // return this.tasks.filter((task) => task.userId === this.userId); // filter them for the task that belongs to the user
    return this.tasksService.getUserTasks(this.userId);
  }

  // onCompleteTask(id: string){
  //   // this.tasks = this.tasks.filter((task) => task.id !== id);
  // }

  onStartAddTask(){
    this.isAddingTask = true;
  }
  
  onCloseAddTask(){
    this.isAddingTask = false;
  }

  // get the task data
  // onAddTask(taskData: {
  //   userId: string;
  //   title: string;
  //   summary: string;
  //   dueDate: string;
  // }) {

  // }
  // OR
  // onAddTask(taskData: NewTaskData) {
  //   // push to an existing "tasks" array
  //   // if u choose to add it at the beginning of the array you can use "unshift" instead of "push"
  //   // this.tasks.unshift({
  //   //   // id: this.tasks.length.toString(),
  //   //   id: new Date().getTime().toString(),
  //   //   userId: this.userId,
  //   //   title: taskData.title,
  //   //   summary: taskData.summary,
  //   //   dueDate: taskData.date
  //   // });
  //   this.isAddingTask = false;
  // }
  
}

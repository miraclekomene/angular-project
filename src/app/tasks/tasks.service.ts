import { Injectable } from "@angular/core";
import { type NewTaskData } from "./task/task.model";
// the idea behind dependency injection is
// that you don't create this instance on your own,
// but that you instead tell Angular
// that you need such an instance
// and you let Angular create it.
// And therefore Angular can create this instance once,
// and you can then use this one instance
// in different components,
@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = [
      {
        id: 't1',
        userId: 'u1',
        title: 'Master Angular',
        summary:
          'Learn all the basic and advanced features of Angular & how to apply them.',
        dueDate: '2025-12-31',
      },
      {
        id: 't2',
        userId: 'u3',
        title: 'Build first prototype',
        summary: 'Build a first prototype of the online shop website',
        dueDate: '2024-05-31',
      },
      {
        id: 't3',
        userId: 'u3',
        title: 'Prepare issue template',
        summary:
          'Prepare and describe an issue template which will help with project management',
        dueDate: '2024-06-15',
      },
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks');

    // check if "tasks" item exist in the localstorage
    // However, the tasks we retrieve from local storage,
    // this constant here, will always be a string
    // because we can't store complex values like arrays
    // or objects in local storage like this.
    // Instead, we have to convert them to JSON first,
    // which in the end is a string that has a certain format.
    // So the assumption is that the tasks, if they exist,
    // will be stored in that JSON format,
    // which is a standard format in programming.
    // parse the tasks as JSON
    // to convert them back to an array.
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string){
    return this.tasks.filter(task => task.userId === userId);
  }

  addTask(taskData: NewTaskData, userId:string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date
    });
    
    // return taskData;
    this.saveTasks();
  }

  removeTask(id: string) {
    // implement remove task logic here
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks();
  }

  private saveTasks() {
    // set an item with a key of tasks,
    // because that's also the key we're looking for
    // when retrieving the tasks here.
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
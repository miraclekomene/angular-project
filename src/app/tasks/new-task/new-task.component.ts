import { Component, EventEmitter, Output, Input, inject} from '@angular/core';
// import { FormsModule } from '@angular/forms'
// import { type NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  // standalone: true,
  // imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})

export class NewTaskComponent {
  @Input({required: true}) userId!: string;
  @Output() close = new EventEmitter<void>();
  // specifying data type to the on object
  // @Output() add = new EventEmitter<{title: string; summary: string; date: string}>();
  // OR
  // @Output() add = new EventEmitter<NewTaskData>();

  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  // OR Using Signals
  // enteredTitle = signal('');
  // enteredSummary = signal('');
  // enteredDate = signal('');

  // this inject function does what the name implies,
  // it injects a dependency
  // and provides it as a value for this property.
  private tasksService = inject(TasksService)

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    // console.log(this.enteredTitle, this.enteredSummary, this.enteredDate);
    // OR
    // this.add.emit({
    //   title: this.enteredTitle,
    //   summary: this.enteredSummary,
    //   date: this.enteredDate
    // })
    // OR 
    this.tasksService.addTask({
      title: this.enteredTitle, 
      summary: this.enteredSummary,
      date: this.enteredDate    
    }, this.userId);
    this.close.emit();
  }
}

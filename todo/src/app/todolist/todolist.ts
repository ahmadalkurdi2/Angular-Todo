import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule, CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  taskArray: { taskName: string; isCompleted: boolean; isEditable: boolean }[] = [
    {
      taskName: 'Sample Task',
      isCompleted: false,
      isEditable: false,
    },
  ];
  onSubmit(form: NgForm) {
    console.log(form);
    this.taskArray.push({
      taskName: form.controls['task'].value,
      isCompleted: false,
      isEditable: false,
    });
    form.reset();
  }

  onDelete(index: number) {
    console.log(index);
    this.taskArray.splice(index, 1);
  }

  onEdit(index: number) {
    this.taskArray[index].isEditable = true;
  }

  onSave(index: number,newTask: string) {
    this.taskArray[index].taskName = newTask;
    this.taskArray[index].isEditable = false;
  }

  onCheck(index: number) {
    console.log('this.taskArray');
    this.taskArray[index].isCompleted = !this.taskArray[index].isCompleted;
  }
}

import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'task2';
@ViewChild('stuForm')stuForm!:NgForm;
onSubmit(form: NgForm) {
    console.log(form.value);

    alert('Registration Successful!');

    form.reset();
  }
}

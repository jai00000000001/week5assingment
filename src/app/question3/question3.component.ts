import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-question3',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './question3.component.html',
  styleUrls: ['./question3.component.css']
})
export class Question3Component {
  name: string = '';
  age: number | null = null;

  getMessage(): string {
    if (this.age === null || this.name.trim() === '') {
      return '';
    }

    if (this.age < 13) {
      return `Hello ${this.name}, you are a child.`;
    } else if (this.age >= 13 && this.age <= 19) {
      return `Hello ${this.name}, you are a teenager.`;
    } else {
      return `Hello ${this.name}, you are an adult.`;
    }
  }
}


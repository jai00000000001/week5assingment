import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-question2',
  standalone: true,
  imports: [FormsModule],     // ✅ to use ngModel
  templateUrl: './question2.component.html',
  styleUrls: ['./question2.component.css']
})
export class Question2Component {
  name: string = '';
  age: number | null = null;
}

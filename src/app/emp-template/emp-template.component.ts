import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-emp-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emp-template.component.html',
  styleUrls: ['./emp-template.component.css']
})
export class EmpTemplateComponent {
  // Initially empty
  employees: any[] = [];

  // For testing you can later add data dynamically
  addEmployee() {
    this.employees.push({ code: 'emp105', name: 'new emp' });
  }
}

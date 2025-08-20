import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-emp-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './emp-add.component.html',
  styleUrls: ['./emp-add.component.css']
})
export class EmpAddComponent {
  code: string = '';
  name: string = '';
  gender: string = '';
  annualSalary: number | null = null;
  dateOfBirth: string = '';

  constructor(private employeeService: EmployeeService) {}

  addEmployee() {
    if (this.code && this.name && this.gender && this.annualSalary && this.dateOfBirth) {
      let newEmp = {
        code: this.code,
        name: this.name,
        gender: this.gender,
        annualSalary: this.annualSalary,
        dateOfBirth: this.dateOfBirth
      };
      this.employeeService.addEmployee(newEmp);

      // clear form
      this.code = '';
      this.name = '';
      this.gender = '';
      this.annualSalary = null;
      this.dateOfBirth = '';
      alert("Employee added successfully!");
    }
  }
}


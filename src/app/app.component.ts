import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Question2Component } from './question2/question2.component';
import { Question3Component } from './question3/question3.component';
import { Question4Component } from './question4/question4.component';
import { EmpListComponent } from './emp-list/emp-list.component';
import { EmpAddComponent } from './emp-add/emp-add.component';
import { EmpTemplateComponent } from './emp-template/emp-template.component';
import { ChildComponent } from './child/child.component';

import { ProductsComponent } from './products/products.component';
import { SaveforlaterComponent } from './saveforlater/saveforlater.component';

import { ProductsComponent } from './products/products.component';
import { SaveforlaterComponent } from './saveforlater/saveforlater.component';


@Component({
    selector: 'app-root',
    standalone: true,
  
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  
  
  
  
  imports: [
    FormsModule,
    Question2Component,
    Question3Component,
    Question4Component,
    EmpListComponent,
    EmpAddComponent,
    EmpTemplateComponent,
    ChildComponent,
    ProductsComponent, SaveforlaterComponent
    ProductsComponent, SaveforlaterComponent
  ],

})
export class AppComponent {
  name: string = '';   
  age: number | null = null; 

  parentName: string = 'Jai Harish'; 
}

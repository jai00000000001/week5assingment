import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../products.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
})
export class ProductsComponent {
  products: any[] = [];

  constructor(private ps: ProductsService) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.ps.getProducts().then(data => this.products = data);
  }

  addToSaveForLater(product: any) {
    this.ps.addSaveForLater(product).then(() => {
      alert(`${product.title} added to SaveForLater!`);
    });
  }

  deleteAllProducts() {
    if(confirm('Are you sure you want to delete all products?')) {
      this.ps.deleteAllProducts().then(() => {
        alert('All products deleted!');
        this.products = [];
      });
    }
  }
}

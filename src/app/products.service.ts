import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private productsUrl = 'http://localhost:3000/products';
  private saveForLaterUrl = 'http://localhost:3000/saveforLater';

  constructor() { }

  // Fetch all products
  getProducts(): Promise<any[]> {
    return fetch(this.productsUrl)
      .then(res => res.json());
  }

  // Fetch all saveforLater
  getSaveForLater(): Promise<any[]> {
    return fetch(this.saveForLaterUrl)
      .then(res => res.json());
  }

  // Add product to saveforLater
  addSaveForLater(product: any): Promise<any> {
    return fetch(this.saveForLaterUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    }).then(res => res.json());
  }

  // Delete all products
  deleteAllProducts(): Promise<any> {
    return fetch(this.productsUrl)
      .then(res => res.json())
      .then(products => {
        const deletePromises = products.map((p: any) =>
          fetch(`${this.productsUrl}/${p.id}`, { method: 'DELETE' })
        );
        return Promise.all(deletePromises);
      });
  }
}

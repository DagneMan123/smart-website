class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  displayProduct() {
    console.log(`Product: ${this.name}`);
    console.log(`Price: $${this.price.toFixed(2)}`); // Fixed: toFixed instead of tofixed
  }

  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}

const salesTax = 0.05;
const product1 = new Product("shirt", 19.99);
const product2 = new Product("pants", 22.50);

product2.displayProduct();
const total = product2.calculateTotal(salesTax);

console.log(`Total price (with tax): $${total.toFixed(2)}`); // Fixed: Used backticks for template literal
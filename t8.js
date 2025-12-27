// Base Product class
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  display() {
    return `
      <div class="product-card">
        <h2>${this.name}</h2>
        <p>Price: $${this.price}</p>
      </div>
    `;
  }
}

// Inherited class for Book
class Book extends Product {
  constructor(name, price, author) {
    super(name, price);
    this.author = author;
  }

  display() {
    return `
      <div class="product-card">
        <h2>${this.name}</h2>
        <p>Author: ${this.author}</p>
        <p>Price: $${this.price}</p>
      </div>
    `;
  }
}

// Inherited class for Gadget
class Gadget extends Product {
  constructor(name, price, brand) {
    super(name, price);
    this.brand = brand;
  }

  display() {
    return `
      <div class="product-card">
        <h2>${this.name}</h2>
        <p>Brand: ${this.brand}</p>
        <p>Price: $${this.price}</p>
      </div>
    `;
  }
}

// Sample products
const products = [
  new Book("The Great Gatsby", 10, "F. Scott Fitzgerald"),
  new Gadget("Smartphone", 499, "TechBrand"),
  new Book("1984", 12, "George Orwell"),
  new Gadget("Laptop", 899, "SuperTech")
];

// Display products
const productList = document.getElementById("product-list");
products.forEach(product => {
  productList.innerHTML += product.display();
});

// Theme toggle
const body = document.body;
document.getElementById("theme-toggle").addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  body.classList.toggle("light-theme");
});
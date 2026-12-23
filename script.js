// JavaScript Assignment #8 – Objects & Nested Objects

// ==========================================
// Task 1: Access Employee Information
// ==========================================
const company = {
  name: "Tech Solutions",
  employees: {
    emp1: { name: "Ali", role: "Developer", salary: 80000 },
    emp2: { name: "Sara", role: "Designer", salary: 70000 },
  },
};

console.log("--- Task 1 ---");
console.log("Ali's role:", company.employees.emp1.role);
console.log("Sara's salary:", company.employees.emp2.salary);

// ==========================================
// Task 2: Update Object Property
// ==========================================
const product = {
  id: 101,
  name: "Headphones",
  price: 3500,
};

product.price = 4000; // Update price
console.log("\n--- Task 2 ---");
console.log("Updated product:", product);

// ==========================================
// Task 3: Object with Array
// ==========================================
const student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Math", "Physics", "Computer"],
};

console.log("\n--- Task 3 ---");
console.log("All subjects:", student.subjects);
console.log("Second subject:", student.subjects[1]);

// ==========================================
// Task 4: Array of Objects
// ==========================================
const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 78 },
  { name: "Hina", marks: 92 },
];

console.log("\n--- Task 4 ---");
console.log("First student name:", students[0].name);
console.log("Last student marks:", students[students.length - 1].marks);

// ==========================================
// Task 5: Nested Object (Real-World Example)
// ==========================================
const user = {
  username: "user123",
  profile: {
    email: "user@mail.com",
    address: {
      city: "Karachi",
      zip: "75000",
    },
  },
};

console.log("\n--- Task 5 ---");
console.log("User email:", user.profile.email);
console.log("City name:", user.profile.address.city);

// ==========================================
// Task 6: Modify Nested Object Value
// ==========================================
const order = {
  orderId: 555,
  delivery: {
    status: "Pending",
    days: 5,
  },
};

order.delivery.status = "Delivered"; // Modify nested value
console.log("\n--- Task 6 ---");
console.log("Updated order:", order);

// ==========================================
// Task 7: Object with Array of Objects
// ==========================================
const cart = {
  items: [
    { name: "Shirt", price: 2000 },
    { name: "Shoes", price: 5000 },
  ],
};

console.log("\n--- Task 7 ---");
console.log("Price of Shoes:", cart.items[1].price);
cart.items[0].price = 2200; // Change Shirt price
console.log("Updated items array:", cart.items);

// ==========================================
// Task 8: Add New Property
// ==========================================
const mobile = {
  brand: "Samsung",
  model: "S21",
};

mobile.price = 120000; // Add new property
console.log("\n--- Task 8 ---");
console.log("Complete mobile object:", mobile);

// ==========================================
// Task 9: Loop Through Object Properties
// ==========================================
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
};

console.log("\n--- Task 9 ---");
for (let key in car) {
  console.log(key + ":", car[key]);
}

// ==========================================
// Task 10: Mini Real-World Object
// ==========================================
const menuItem = {
  name: "Burger",
  price: 450,
  available: true,
};

console.log("\n--- Task 10 ---");
console.log("Item:", menuItem.name, "| Price:", menuItem.price);
menuItem.available = false; // Update availability
console.log("Updated menuItem:", menuItem);

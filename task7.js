// Task 1: Employee Salary Dashboard
let employees = [
  { name: "Rithika", salary: 45000 },
  { name: "Rahul", salary: 60000 },
  { name: "Priya", salary: 120000 }
];
// Display all employee names using map().
console.log(employees.map(emp => emp.name));
// Show employees with salary greater than ₹50,000 using filter().
console.log(employees.filter(emp => emp.salary > 50000));
// Find the first employee whose salary is above ₹1,00,000 using find().
console.log(employees.find(emp => emp.salary > 100000));
// Calculate the total salary expense using reduce().
let total = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log("Total Salary:", total);


// Task 2: E-Commerce Cart Management
let cart1 = ["Laptop", "Mouse"];
let cart2 = ["Keyboard", "Headset"];
// Merge two product arrays using the spread operator.
let cart = [...cart1, ...cart2];
console.log(cart);
// Add a new product while keeping the original array unchanged.
let newCart = [...cart, "Monitor"];
console.log(newCart);
// Create a function checkout(...products) using the rest operator.
function checkout(...products) {
    console.log(products);
    console.log("Total Products:", products.length);
}
checkout("Laptop", "Mouse", "Keyboard", "Headset", "Monitor");


// Task 3: Student Report Card
let student = {
    name: "Rithika",
    department: "IT",
    marks: [80, 90, 85]
};
// Extract name, department, and marks using object destructuring.
let { name, department, marks } = student;
// Extract the first three subject marks using array destructuring.
let [m1, m2, m3] = marks;
let total1 = m1 + m2 + m3;
let average = total1 / 3;
console.log("Student Name:", name);
console.log("Department:", department);
console.log("Total Marks:", total);
console.log("Average Marks:", average);


// Task 4: Product Search System
let search = "  Laptop  ";
let product = "Gaming Laptop";
search = search.trim().toLowerCase();
console.log(search);
console.log(product.toLowerCase().includes(search));
console.log(product.replace("Laptop", "[Laptop]"));


// Task 5: Movie Collection Manager
let movies = ["Leo", "Jailer", "Master"];
// Add new movies using push().
movies.push("Vikram");
console.log(movies);
// Remove the last movie using pop().
movies.pop();
console.log(movies);
// Remove the first movie using shift().
movies.shift();
console.log(movies);
// Add a featured movie at the beginning using unshift().
movies.unshift("Coolie");
console.log(movies);
// Replace one movie using splice().
movies.splice(1, 1, "GOAT");
console.log(movies);
// Sort movie ratings in descending order.
let ratings = [4, 5, 3, 2, 1];
ratings.sort((a, b) => b - a);
console.log(ratings);
// Check whether a movie exists using includes().
console.log(movies.includes("GOAT"));
//Task 1: Employee Salary Calculator

let basicSalary = 25000;

let hra = basicSalary * 20 / 100;
let bonus = basicSalary * 10 / 100;

let totalSalary = basicSalary + hra + bonus;

let tax = totalSalary * 5 / 100;

let finalSalary = totalSalary - tax;

console.log("Basic Salary :", basicSalary);
console.log("HRA :", hra);
console.log("Bonus :", bonus);
console.log("Tax :", tax);
console.log("Final Salary :", finalSalary);
//output :Basic Salary : 25000
// HRA : 5000
// Bonus : 2500
// Tax : 1625
// Final Salary : 30875
//-----------------------------------------------------------------------------------//
//Task 2 :Student Grade System
let marks = 85;

if (marks >= 90 && marks <= 100) {
    console.log("Grade : A+");
}
else if (marks >= 80 && marks <= 89) {
    console.log("Grade : A");
}
else if (marks >= 70 && marks <= 79) {
    console.log("Grade : B");
}
else if (marks >= 60 && marks <= 69) {
    console.log("Grade : C");
}
else {
    console.log("Grade : Fail");
}
//output : let marks = 95;
//Grade : A+
//let marks = 82;
//Grade : A
//let marks = 75;
//Grade : B
//let marks = 65;
//Grade : C
//let marks = 55;
//Grade : Fail
//-----------------------------------------------------------------------------------//
//Task 3: : Login Authentication System
let username = "admin";
let password = "12345";

if (username === "admin") {
    if (password === "12345") {
        console.log("Login Success");
    } else {
        console.log("Invalid Password");
    }
} else {
    console.log("Invalid Username");
}
//output : Case 1: username = "admin", password = "12345"
//Login Success
//Case 2: username = "admin", password = "wrong"
//Invalid Password
//Case 3: username = "user", password =
//output : Login Failed
//---------------------------------------------------------------------------//


//Task 4: ATM Withdrawal Machine
let balance = 5000;
let withdrawalAmount = 3000;

if (withdrawalAmount > balance) {
    console.log("Insufficient Balance");
} else {
    balance = balance - withdrawalAmount;
    console.log("Withdrawal Success");
    console.log("Remaining Balance :", balance);
}
//output :Withdrawal Success
//Remaining Balance : 2000
//let balance = 5000;
//let withdrawalAmount = 6000;
//output : Insufficient Balance
//--------------------------------------------------------------------------//
//Task 5: E-Commerce Discount System

let purchaseAmount = 12000;
let discount = 0;

if (purchaseAmount >= 10000) {
    discount = purchaseAmount * 20 / 100;
} 
else if (purchaseAmount >= 5000) {
    discount = purchaseAmount * 10 / 100;
} 
else if (purchaseAmount >= 2000) {
    discount = purchaseAmount * 5 / 100;
} 
else {
    discount = 0;
}

let finalAmount = purchaseAmount - discount;

console.log("Original Amount :", purchaseAmount);
console.log("Discount :", discount);
console.log("Final Amount :", finalAmount);
//output : Original Amount : 12000
//Discount : 2400
//Final Amount : 9600
//-----------------------------------------------------------------------------------//
//Task 6: Traffic Fine Checker
let helmet = "No";
let license = "No";

if (helmet === "No" && license === "No") {
    console.log("Fine : ₹3000");
}
else if (helmet === "No") {
    console.log("Fine : ₹1000");
}
else if (license === "No") {
    console.log("Fine : ₹2000");
}
else {
    console.log("No Fine");
}
//Both missing
//let helmet = "No";
//let license = "No";
//output : Fine : ₹3000
//only helmet missing 
//let helmet = "No";
//let license = "Yes";
//output : Fine : ₹1000
//only license missing
//let helmet = "Yes";
//let license = "No";
//output : Fine : ₹2000
//both present
//let helmet = "Yes";
//let license = "Yes";
//output : No Fine
//-----------------------------------------------------------------------------------//

//Task 7: Employee Attendance Tracker
let attendance = ["P", "P", "A", "P", "A", "P", "P"];

let presentDays = 0;
let absentDays = 0;

for (let i = 0; i < attendance.length; i++) {
    if (attendance[i] === "P") {
        presentDays++;
    } else if (attendance[i] === "A") {
        absentDays++;
    }
}

console.log("Present Days :", presentDays);
console.log("Absent Days :", absentDays);

//Output:Present Days : 5
//Absent Days : 2
//-----------------------------------------------------------------------------------//


//Task 8: Product Inventory Management
let product = {
    productName: "Laptop",
    price: 50000,
    stock: 10
};

for (let key in product) {
    console.log(key + " : " + product[key]);
}

//output :productName : Laptop
// price : 50000
// stock : 10
//------------------------------------------------------------------------------------//

//Task 9: Cab Fare Calculator
let distance = 12;
let fare = 0;

if (distance <= 5) {
    fare = distance * 20;
}
else if (distance <= 10) {
    fare = (5 * 20) + ((distance - 5) * 15);
}
else {
    fare = (5 * 20) + (5 * 15) + ((distance - 10) * 10);
}

console.log("Distance :", distance, "KM");
console.log("Total Fare : ₹" + fare);

//output :Distance : 12 KM
//Total Fare : ₹195
//----------------------------------------------------------------------------------------//
//Task 10: Mini Employee Management System (Real Company Task)
let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kiran", salary: 30000 },
    { id: 3, name: "Navi", salary: 40000 }
];

console.log("Employee Details:");
for (let i = 0; i < employees.length; i++) {
    console.log(employees[i]);
}

let highestSalaryEmployee = employees[0];
let lowestSalaryEmployee = employees[0];

 totalSalary = 0;

for (let i = 0; i < employees.length; i++) {
    totalSalary += employees[i].salary;

    if (employees[i].salary > highestSalaryEmployee.salary) {
        highestSalaryEmployee = employees[i];
    }

    if (employees[i].salary < lowestSalaryEmployee.salary) {
        lowestSalaryEmployee = employees[i];
    }
}

let totalEmployees = employees.length;

console.log("Highest Salary Employee:", highestSalaryEmployee);
console.log("Lowest Salary Employee:", lowestSalaryEmployee);
console.log("Total Employees:", totalEmployees);
console.log("Total Salary Expenditure:", totalSalary);

// Output:
// Employee Details:
// {id: 1, name: "Rahul", salary: 25000}
// {id: 2, name: "Kiran", salary: 30000}
// {id: 3, name: "Navi", salary: 40000}

// Highest Salary Employee:
// {id: 3, name: "Navi", salary: 40000}

// Lowest Salary Employee:
// {id: 1, name: "Rahul", salary: 25000}

// Total Employees: 3

// Total Salary Expenditure: 95000
//----------------------------------------------------------------------------------------//

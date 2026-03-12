// 1. Employee Salary Analysis System

const employees = [
  { name: "Venkatesan", salary: 25000 },
  { name: "Naveen", salary: 55000 },
  { name: "Harshit", salary: 40000 },
  { name: "Sugunesh", salary: 35000 },
  { name: "Madhesh", salary: 27000 },
  { name: "Gokul", salary: 80000 },
];

// Employee Salary more than 4000

const highestEarningEmployees = employees.filter((current) => {
  return current.salary > 40000;
});

console.log("Employee earning above 40000:", highestEarningEmployees);

// First Employee Whose Salary Above 7000

const highestPayRollVal = employees.find((highestSal) => {
  return highestSal.salary > 70000;
});
console.log("First Employee Aerning Above 70000:", highestPayRollVal);

// Total Salary Of All Employees

const totalSalaryValue = employees.reduce((total, emp) => {
  return total + emp.salary;
}, 0);
console.log("Total Salary of ALl Employees:", totalSalaryValue);

// Check Any Employees Salary is Below 20000

const employeeSalaryValue = employees.some((employe) => {
  return employe.salary < 20000;
});

console.log("Any Employee Salary Below 20000:", employeeSalaryValue);

// Check All Employees Salary are Above 20000
const checkAllSalary = employees.every((earning) => {
  return earning.salary > 20000;
});
console.log("Is All Employee Salaries above 20000:", checkAllSalary);

// 2.E-Commerce Product Search

let products = ["laptop", "mobile", "tablet", "smartwatch", "mobile"];

//  Check "Tablet" Exists in the product list

const checkTablet = products.includes("tablet");
console.log("Tablet exists:", checkTablet);

// Find the first index of "mobile".

const firstMobileIndexValue = products.indexOf("mobile");
console.log("First index of Mobile:", firstMobileIndexValue);

// Find the last index of "mobile".

const lastMobileIndexValue = products.lastIndexOf("mobile");
console.log("First index of Mobile:", lastMobileIndexValue);

// check if "camera" exists

const checkCamera = products.includes("camera");
console.log("Camera exists:", checkCamera);

// 3. Website Username Formatter

let username = "    Venkatesan        ";

// Remove Extra Space

let removedEmptySpace = username.trim();
console.log("With spaces:", username);
console.log("Without spaces:", removedEmptySpace);

//  username to Uppercase

let uppercaseUsername = username.toUpperCase();
console.log("Uppercase:", uppercaseUsername);

// username to Lowercase

let lowercaseUsername = username.toLowerCase();
console.log("Lowercase:", lowercaseUsername);

// Extract only first 6 character of the username

let firstSixCharacters = username.slice(0, 6);
console.log("First 6 characters:", firstSixCharacters);

//  4. Game Platform Data Processing

let games = ["cricket", "football", "hockey", "tennis"];

// Show All the games

let showAllGames = games.forEach((game) => {
  console.log(game);
});

//  new array

let gamelist = games.map((game) => {
  return `Game : ${game}`;
});
console.log(gamelist);

// 5. Student Marks Analyzer

let marks = [45, 90, 23, 67, 88, 12];

// Sort Marks descending order

let ascendingMarks = [...marks].sort((a, b) => a - b);
console.log("Ascending order:", ascendingMarks);

// Sort Marks ascending order

let descendingMarks = [...marks].sort((a, b) => b - a);
console.log("Ascending order:", descendingMarks);

//  Reverse the marks

let reverseMarks = [...marks].reverse();
console.log("Original array:", marks);
console.log("Reversed array:", reverseMarks);

// 6. Salary Report Generator

let salaries = [10000, 20000, 30000, 40000];

// Find total paid by company

let totalSalary = salaries.reduce((total, salary) => {
  return total + salary;
}, 0);
console.log("Total Salary:", totalSalary);

//  Find Average Salary

let averageSalary = totalSalary / salaries.length;
console.log("Average Salary:", averageSalary);

// 7.URl Processor

let url = "www-stackly-com";

// Covert the String into array using split()

let urlArray = url.split("-");
console.log(urlArray);

//  8.Job Role Modifier

let role = "python developer";

// Replace python -> javascript

let updaterole = role.replace("python", "javascript");
console.log("Previous Role", role);
console.log("Updated Role:", updaterole);

// Check if role start with "python"

let startWithPython = role.startsWith("python");
console.log("Start with python;", startWithPython);

// Check if role end with "developer"

let roleEndWith = role.endsWith("developer");
console.log("Ends with developer:", roleEndWith);

//  9. Nested Array Data Cleanup

let data = [1, 2, [3, 4, [5, 6]]];

let cleanData = data.flat(Infinity);
console.log(cleanData);

//  10. Sports Data Slice

let sports = ["cricket", "football", "tennis", "hockey", "golf"];

// Extract football and tennis

let selectedSports = sports.slice(1, 3);
console.log(selectedSports);

// Extract first 3 sports

let firstthree = sports.slice(0, 3);
console.log(firstthree);

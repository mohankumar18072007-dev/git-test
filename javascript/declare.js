// 1. Declare three variables to store your name, age and city. Print all three values.


let name = "Mohan kumar"
let age = 19
let city = "Chennai"

console.log(name)
console.log(age)
console.log(city)

// 2. Declare a variable price = 500. Change its value to 750 and print the updated value.

let price = 500
price = 750
console.log(price)

// 3. Create two variables a = 10 and b = 20. Swap their values using a third variable.

let a = 10;
let b = 20;
let temp;

temp = a;
a = b;
b = temp;

console.log(a);
console.log(b);

// 4. Declare a variable using var. Redeclare it with another value and print the result.

var developerName = "Mohan kuamr"
var developerName = "Python Developer"
console.log(developerName)

// 5. Declare a variable using let. Change its value and print the updated result.

let currentAge = 19;
currentAge = 20;
console.log(currentAge);

// 6. Declare a variable using const. Try changing its value and observe the error.

const fixedSalary = 25000
// fixedSalary = 30000
console.log(fixedSalary)

// ### Part 2: Primitive Data Types
// 7. Create a string variable containing your favourite movie name. Print its value and data type.

let movieName = "OM Operation Mole Chapter-1";
console.log(movieName);
console.log(typeof movieName);

// 8. Create two number variables containing your salary and age. Print their data types.

let monthlySalary = 25000;
let personAge = 22;

console.log(typeof monthlySalary);
console.log(typeof personAge);

// 9. Create a Boolean variable isStudent = true. Print its value and data type.

let isStudent = true;
console.log(isStudent);
console.log(typeof isStudent);

// 10. Declare a variable without assigning any value. Check its data type.

let unassignedValue;
console.log(unassignedValue);
console.log(typeof unassignedValue);

// 11. Create a variable with null value. Print its value and data type.

let emptyValue = null;
console.log(emptyValue);
console.log(typeof emptyValue);

// 12. Create a BigInt variable and check its data type.

let bigNumber = 12345678901234567890;
console.log(bigNumber);
console.log(typeof bigNumber);

// 13. Create a Symbol variable and check its data type.

let uniqueSymbol = Symbol("id");
console.log(uniqueSymbol);
console.log(typeof uniqueSymbol);


// 14. Predict the output:
 
let a1 = 10;

let b1 = "10";

console.log(typeof a1);

console.log(typeof b1);

console.log(a1 + b1);



// 15. Predict the output:

let x;
let y = null;
console.log(x);
console.log(y);
console.log(typeof x);
console.log(typeof y);

// 16. Predict the output:
let numA = 5;
let numB = 10;
numA = numB;
numB = 20;
console.log(numA);
console.log(numB);

// 17. Create a student profile using variables and store the following details:

let studentName = "Mohan kumar";
let rollNumber = 7712;
let age1 = 19;
let courseName = "Python Full Stack";
let fees = 400000;
let isEnrolled = true;
let previousExperience = null;

console.log("Student Name:", studentName, typeof studentName);

console.log("Roll Number:", rollNumber, typeof rollNumber);

console.log("Age:", age1, typeof age);

console.log("Course Name:", courseName, typeof courseName);

console.log("Fees:", fees, typeof fees);

console.log("Is Enrolled:", isEnrolled, typeof isEnrolled);

console.log("Previous Experience:", previousExperience, typeof previousExperience);
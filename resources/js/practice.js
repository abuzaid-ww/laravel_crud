console.log("practice");
class StudentExample {
  constructor(name) {
    this.name = name;
  }

  greetStudent() {
    return `Hello ${this.name}`;
  }
}

const studentOneExample = new StudentExample("John");

console.log(studentOneExample.greetStudent());

// ======================================================
function EmployeeExample(name) {
  this.name = name;
}

EmployeeExample.prototype.showEmployee = function () {
  return this.name;
};

const employeeOneExample = new EmployeeExample("David");

console.log(employeeOneExample.showEmployee());
// ======================================================
const productObjectExample = {
  name: "Laptop",
  price: 50000,
  brand: "Dell",
};

console.log(productObjectExample.name);
console.log(productObjectExample.price);
// ======================================================
const employeeObjectExample = {
  name: "John",
  salary: 40000,

  showEmployeeDetails() {
    return `${this.name} earns ${this.salary}`;
  },
};

console.log(employeeObjectExample.showEmployeeDetails());
// ======================================================
const carObjectExample = {
  brand: "Toyota",
};

carObjectExample.color = "Black";
carObjectExample.brand = "Honda";

console.log(carObjectExample);
// ======================================================
function firstFunctionExample() {
  secondFunctionExample();
}

function secondFunctionExample() {
  console.log("Second function executed");
}

firstFunctionExample();
// ======================================================
function outerClosureExample() {
  let countClosureExample = 0;

  return function innerClosureExample() {
    countClosureExample++;
    console.log(countClosureExample);
  };
}

const counterClosureExample = outerClosureExample();

counterClosureExample(); // 1
counterClosureExample(); // 2
// ======================================================
console.log(hoistedNameExample);

var hoistedNameExample = "John";
// ======================================================
let globalMessageExample = "Hello";

function outerScopeExample() {
  let localMessageExample = "JavaScript";

  function innerScopeExample() {
    console.log(globalMessageExample);
    console.log(localMessageExample);
  }

  innerScopeExample();
  innerScopeExample();
}

outerScopeExample();
// ======================================================
console.log("Start");

console.log("Middle");

console.log("End");
// ======================================================
console.log("First");

setTimeout(() => {
  console.log("Second");
  ("");
}, 0);

console.log("Third");
// ======================================================
console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise executed");
});

console.log("End");
// ======================================================
console.log("One");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("Two");
// ======================================================
const studentNameDay5 = "Rahul";
const studentAgeDay5 = 25;

console.log(`My name is ${studentNameDay5} and I am ${studentAgeDay5} years old.`);
// ======================================================
const studentObjectDay5 = {
  name: "John",
  age: 24,
  city: "Delhi",
};

const { name: studentNameExtractedDay5, age: studentAgeExtractedDay5 } = studentObjectDay5;

console.log(studentNameExtractedDay5);
console.log(studentAgeExtractedDay5);
// ======================================================
const firstArrayDay5 = [10, 20, 30];

const secondArrayDay5 = [...firstArrayDay5, 40, 50];

console.log(secondArrayDay5);
// ======================================================
function calculateTotalDay5(...numbersDay5) {
  return numbersDay5.reduce((total, number) => total + number, 0);
}

console.log(calculateTotalDay5(10, 20, 30, 40));
// ======================================================
const paymentPromiseDay6 = new Promise((resolve, reject) => {
  const paymentSuccessDay6 = true;

  if (paymentSuccessDay6) {
    resolve("Payment successful");
  } else {
    reject("Payment failed");
  }
});

paymentPromiseDay6.then((result) => console.log(result)).catch((error) => console.log(error));
// ======================================================
const promiseOneDay6 = Promise.resolve("Task 1");
const promiseTwoDay6 = Promise.resolve("Task 2");

Promise.all([promiseOneDay6, promiseTwoDay6]).then((results) => console.log(results));
// ======================================================
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.log(error));
// ======================================================
async function fetchUsersDay6() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.log(error.message);
  }
}

fetchUsersDay6();
// ======================================================
console.log("================================================");
const users = [
  { id: 1, name: "Abu", age: 25, role: "developer", active: true },
  { id: 2, name: "Rahul", age: 30, role: "designer", active: false },
  { id: 3, name: "John", age: 22, role: "developer", active: true },
  { id: 4, name: "Sara", age: 28, role: "manager", active: true },
  { id: 5, name: "Alex", age: 35, role: "designer", active: false },
];
const activeUsers = users.filter((user) => user.active);
console.log("activeUsers", activeUsers);
const findUsers = users.find((user) => user.name === "Sara");
console.log("findUsers", findUsers);
const someUsers = users.filter((user) => user.role === "developer");
console.log("someUser", someUsers);
const newArray = users.map((user) => user.name);
console.log("newArray", newArray);
const calcUsers =
  users.reduce((acc, curr) => {
    return acc + curr.age;
  }, 0) / users.length;
console.log("calcUsers", calcUsers);
const updatedUsers = structuredClone(users);
updatedUsers[0].age = 26;
console.log("updatedUsers", updatedUsers);
console.log("users", users);
// ======================================================
const title = document.querySelector("#title");

if (title) {
  // Change text
  title.textContent = "Welcome to JavaScript";

  // Change CSS
  title.style.color = "blue";

  // Add class
  title.classList.add("active");

  // Remove class
  title.classList.remove("active");

  // Change attribute
  title.setAttribute("title", "Heading");
}
// ======================================================
// Select by ID
const heading = document.getElementById("heading");

// Select first matching element
const firstMessage = document.querySelector(".message");

// Select all matching elements
const messages = document.querySelectorAll(".message");

// Select by class
const paragraphs = document.getElementsByClassName("message");

// Select by tag
const allParagraphs = document.getElementsByTagName("p");

console.log(heading);
console.log(firstMessage);
console.log(messages);
console.log(paragraphs);
console.log(allParagraphs);
// ======================================================
const userList = document.querySelector("#userList");

// Create element
const li = document.createElement("li");

// Add text
li.textContent = "Abu";

// Add to HTML
userList.appendChild(li);

// Create another element
const li2 = document.createElement("li");
li2.textContent = "Rahul";

// Add at the beginning
userList.prepend(li2);

// Remove element
// li.remove();

// Remove all children
// userList.replaceChildren();
// ======================================================
const username = document.querySelector("#username");
const submitBtn = document.querySelector("#submitBtn");
const result = document.querySelector("#result");

// Listen for click event
submitBtn.addEventListener("click", function (event) {
  const value = username.value.trim();

  if (value === "") {
    result.textContent = "Please enter your name";
    return;
  }
});
// ======================================================
const userForm = document.querySelector("#userForm");
const userNameInput = document.querySelector("#userName");
const nameError = document.querySelector("#nameError");

userForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userName = userNameInput.value.trim();
  

  if (userName === "") {
    nameError.textContent = "Name is required";
    return;
  }

  nameError.textContent = "";
  console.log("Submitted:", userName);
});
// ======================================================
const employeeList = document.querySelector("#employeeList");

employeeList.addEventListener("click", (event) => {
  if (event.target.matches(".removeEmployee")) {
    event.target.closest("li").remove();
  }
});
// ======================================================
const bubbleParent = document.querySelector("#bubbleParent");
const bubbleChild = document.querySelector("#bubbleChild");

bubbleParent.addEventListener("click", () => {
  console.log("Parent clicked");
});

bubbleChild.addEventListener("click", () => {
  console.log("Child clicked");
});
// ======================================================
const captureParent = document.querySelector("#captureParent");
const captureChild = document.querySelector("#captureChild");

captureParent.addEventListener(
  "click",
  () => {
    console.log("Parent clicked");
  },
  true,
);

captureChild.addEventListener(
  "click",
  () => {
    console.log("Child clicked");
  },
  true,
);
// ======================================================
const fruitsArray = ["Apple", "Banana", "Mango"];

// Add elements
fruitsArray.push("Orange"); // Add at end
fruitsArray.unshift("Grapes"); // Add at beginning

// Remove elements
fruitsArray.pop(); // Remove from end
fruitsArray.shift(); // Remove from beginning

// Iterate
fruitsArray.forEach((fruit) => {
  console.log(fruit);
});

// Transform
const upperFruits = fruitsArray.map((fruit) => fruit.toUpperCase());

// Filter
const filteredFruits = fruitsArray.filter((fruit) => fruit.length > 5);

// Find
const foundFruit = fruitsArray.find((fruit) => fruit === "Mango");

// Check
const hasApple = fruitsArray.includes("Apple");
const hasLongName = fruitsArray.some((fruit) => fruit.length > 6);
const allStrings = fruitsArray.every((fruit) => typeof fruit === "string");

// Combine into one value
const totalLength = fruitsArray.reduce((total, fruit) => {
  return total + fruit.length;
}, 0);

console.log(upperFruits, filteredFruits, foundFruit);
console.log(hasApple, hasLongName, allStrings, totalLength);
// ======================================================
const userMessage = "  Hello JavaScript World  ";

// Remove extra spaces
const trimmedMessage = userMessage.trim();

// Change case
const upperMessage = userMessage.toUpperCase();
const lowerMessage = userMessage.toLowerCase();

// Extract text
const slicedMessage = userMessage.slice(2, 7);

// Replace text
const replacedMessage = userMessage.replace("JavaScript", "Frontend");

// Search
const includesJavaScript = userMessage.includes("JavaScript");
const startsWithHello = userMessage.trim().startsWith("Hello");
const endsWithWorld = userMessage.trim().endsWith("World");

// Split string into array
const wordsArray = userMessage.trim().split(" ");

// Check length
const messageLength = userMessage.length;

console.log(trimmedMessage);
console.log(upperMessage, lowerMessage);
console.log(slicedMessage, replacedMessage);
console.log(includesJavaScript, startsWithHello, endsWithWorld);
console.log(wordsArray, messageLength);
// ======================================================
const employeeObject = {
  id: 101,
  name: "Abu",
  role: "Frontend Developer",
  salary: 30000,
};

// Access properties
console.log(employeeObject.name);
console.log(employeeObject["role"]);

// Add property
employeeObject.department = "Development";

// Update property
employeeObject.salary = 35000;

// Delete property
delete employeeObject.department;

// Check property
console.log("name" in employeeObject);

// Get keys, values and entries
const employeeKeys = Object.keys(employeeObject);
const employeeValues = Object.values(employeeObject);
const employeeEntries = Object.entries(employeeObject);

// Loop through object
for (const [key, value] of Object.entries(employeeObject)) {
  console.log(key, value);
}

// Copy object (shallow copy)
const copiedEmployee = { ...employeeObject };

console.log(employeeKeys);
console.log(employeeValues);
console.log(employeeEntries);
console.log(copiedEmployee);
// ======================================================
const numbersArray = [40, 10, 100, 5, 25];

// Ascending
const ascendingNumbers = [...numbersArray].sort((a, b) => a - b);

// Descending
const descendingNumbers = [...numbersArray].sort((a, b) => b - a);

// String sorting
const namesArray = ["Rahul", "Abu", "John", "Amit"];

const sortedNames = [...namesArray].sort();

// Sort objects by age
const employeesArray = [
  { name: "Abu", age: 25 },
  { name: "Rahul", age: 30 },
  { name: "John", age: 22 },
];

const sortedEmployees = [...employeesArray].sort((a, b) => a.age - b.age);

console.log(ascendingNumbers);
console.log(descendingNumbers);
console.log(sortedNames);
console.log(sortedEmployees);
// ======================================================
const searchNumbers = [10, 20, 30, 40, 50];

// Check if value exists
const hasNumber = searchNumbers.includes(30);

// Get index
const numberIndex = searchNumbers.indexOf(40);

// Find first matching value
const matchedNumber = searchNumbers.find((number) => number > 25);

// Find matching index
const matchedIndex = searchNumbers.findIndex((number) => number > 25);

// Search inside string
const searchText = "Learning JavaScript";

const hasWord = searchText.includes("JavaScript");
const wordPosition = searchText.indexOf("JavaScript");

// Search objects
const searchUsers = [
  { id: 1, name: "Abu" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "John" },
];

const matchedUser = searchUsers.find((user) => user.id === 2);

console.log(hasNumber);
console.log(numberIndex);
console.log(matchedNumber);
console.log(matchedIndex);
console.log(hasWord, wordPosition);
console.log(matchedUser);
// ======================================================
// Store data
localStorage.setItem("username", "Abu");
localStorage.setItem("userAge", "25");

// Get data
const storedUsername = localStorage.getItem("username");
const storedAge = localStorage.getItem("userAge");

// Update data
localStorage.setItem("username", "Rahul");

// Remove specific data
localStorage.removeItem("userAge");

// Clear all LocalStorage data
// localStorage.clear();

console.log(storedUsername);
console.log(storedAge);
// ======================================================
// Store data
sessionStorage.setItem("currentUser", "Abu");
sessionStorage.setItem("loginStatus", "true");

// Get data
const sessionUser = sessionStorage.getItem("currentUser");
const sessionStatus = sessionStorage.getItem("loginStatus");

// Update data
sessionStorage.setItem("currentUser", "Rahul");

// Remove specific data
sessionStorage.removeItem("loginStatus");

// Clear session storage
// sessionStorage.clear();

console.log(sessionUser);
console.log(sessionStatus);
// ======================================================
const userData = {
  id: 101,
  name: "Abu",
  role: "Frontend Developer",

  skills: ["HTML", "CSS", "JavaScript"],
};

// Object to JSON string
const jsonString = JSON.stringify(userData);

// JSON string to object
const parsedData = JSON.parse(jsonString);

console.log(jsonString);
console.log(parsedData);
console.log(parsedData.name);
console.log(parsedData.skills);
// ======================================================
const productData = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Keyboard", price: 1500 },
];

// Save array in LocalStorage
localStorage.setItem("products", JSON.stringify(productData));

// Get data from LocalStorage
const storedProducts = JSON.parse(localStorage.getItem("products") || "[]");

console.log(storedProducts);
// ======================================================
const storageKey = "employees";

// CREATE
function createEmployee(employee) {
  const employees = JSON.parse(localStorage.getItem(storageKey) || "[]");

  employees.push(employee);

  localStorage.setItem(storageKey, JSON.stringify(employees));
}

// READ
function readEmployees() {
  return JSON.parse(localStorage.getItem(storageKey) || "[]");
}

// UPDATE
function updateEmployee(employeeId, updatedData) {
  const employees = readEmployees();

  const updatedEmployees = employees.map((employee) => {
    if (employee.id === employeeId) {
      return { ...employee, ...updatedData };
    }

    return employee;
  });

  localStorage.setItem(storageKey, JSON.stringify(updatedEmployees));
}

// DELETE
function deleteEmployee(employeeId) {
  const employees = readEmployees();

  const remainingEmployees = employees.filter((employee) => employee.id !== employeeId);

  localStorage.setItem(storageKey, JSON.stringify(remainingEmployees));
}

// Example usage
createEmployee({
  id: 1,
  name: "Abu",
  role: "Frontend Developer",
});

console.log(readEmployees());

updateEmployee(1, {
  role: "Senior Frontend Developer",
});

// deleteEmployee(1);
// ======================================================
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return response.json();
  })
  .then((users) => {
    console.log(users);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });
// ======================================================
const userPromise = new Promise((resolve, reject) => {
  const userLoggedIn = true;

  if (userLoggedIn) {
    resolve("Login successful");
  } else {
    reject(new Error("Login failed"));
  }
});

userPromise
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error.message);
  })
  .finally(() => {
    console.log("Login process completed");
  });
// ======================================================
async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await response.json();

  console.log(users);
}

getUsers();
// ======================================================
async function fetchPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const posts = await response.json();

    console.log(posts);
  } catch (error) {
    console.error("Something went wrong:", error.message);
  } finally {
    console.log("Request completed");
  }
}

fetchPosts();
// ======================================================
async function createPost() {
  try {
    const newPost = {
      title: "Learning JavaScript",
      body: "Practising Fetch API",
      userId: 1,
    };

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPost),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    console.log("Created post:", result);
  } catch (error) {
    console.error(error.message);
  }
}

createPost();
// ======================================================
const apiUrl = "https://jsonplaceholder.typicode.com/posts/1";

// PUT - Replace the resource
async function updatePost() {
  const response = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: 1,
      title: "Updated Title",
      body: "Updated Content",
      userId: 1,
    }),
  });

  if (!response.ok) {
    createEmployee({
      id: 1,
      name: "Abu",
      role: "Frontend Developer",
    });
    createEmployee({
      id: 1,
      name: "Abu",
      role: "Frontend Developer",
    });
    throw new Error(`HTTP Error: ${response.status}`);
  }

  console.log(await response.json());
}

// PATCH - Update selected fields
async function patchPost() {
  const response = await fetch(apiUrl, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "New Updated Title",
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  console.log(await response.json());
}

// DELETE - Delete the resource
async function removePost() {
  const response = await fetch(apiUrl, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  console.log("Post deleted successfully");
}
// ======================================================
async function fetchMultipleData() {
  try {
    const [usersResponse, postsResponse] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts"),
    ]);

    if (!usersResponse.ok || !postsResponse.ok) {
      throw new Error("One or more requests failed");
    }

    const [usersData, postsData] = await Promise.all([usersResponse.json(), postsResponse.json()]);

    // console.log("Users:", usersData);
    // console.log("Posts:", postsData);
  } catch (error) {
    console.error(error.message);
  }
}

fetchMultipleData();
// ======================================================
// Map: Stores employee IDs and names.

const employeeMap = new Map();

employeeMap.set(101, "Abu");
employeeMap.set(102, "Ali");

console.log(employeeMap.get(101)); // Abuconst response = await
console.log(employeeMap.has(102)); // true

employeeMap.delete(102);

console.log(employeeMap.size); // 1
// ======================================================
// Set: Removes duplicate employee IDs.

const employeeIds = new Set([101, 102, 101, 103]);

console.log(employeeIds); // Set {101, 102, 103}

employeeIds.add(104);
employeeIds.delete(102);

console.log(employeeIds.has(101)); // true
console.log(employeeIds.size); // 3
// ======================================================
// WeakMap: Stores additional data associated with an object.

const employee = { id: 101 };

const employeeDetails = new WeakMap();

employeeDetails.set(employee, "Frontend Developer");

console.log(employeeDetails.get(employee)); // Frontend Developer
console.log(employeeDetails.has(employee)); // true
// ======================================================
// WeakSet: Tracks objects that have been verified.

const userOne = { name: "Abu" };
const userTwo = { name: "Ali" };

const verifiedUsers = new WeakSet();

verifiedUsers.add(userOne);
verifiedUsers.add(userTwo);

console.log(verifiedUsers.has(userOne)); // true
console.log(verifiedUsers.has(userTwo)); // true

verifiedUsers.delete(userTwo);

console.log(verifiedUsers.has(userTwo)); // false
// ======================================================
// OOP: Manage employee details using a class.

class EmployeeOOP {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  getDetails() {
    return `${this.name} - ${this.role}`;
  }
}

const employeeOne = new EmployeeOOP("Abu", "Frontend Developer");

console.log(employeeOne.getDetails());
// Abu - Frontend Developer

// ======================================================
// Inheritance: Reuse common employee functionality.

class EmployeeInheritance {
  constructor(name) {
    this.name = name;
  }

  login() {
    console.log(`${this.name} logged in`);
  }
}

class Developer extends EmployeeInheritance {
  writeCode() {
    console.log(`${this.name} is writing code`);
  }
}

const developerOne = new Developer("Abu");

developerOne.login();
developerOne.writeCode();

// ======================================================
// Prototype: Share methods between objects.

const employee2 = {
  login() {
    console.log(`${this.name} logged in`);
  },
};

const developer = Object.create(employee2);

developer.name = "Abu";

developer.login(); // Abu logged in

// ======================================================
// call(): Set this and pass arguments individually.

function employeeDetailsCall(city, role) {
  console.log(`${this.name} works in ${city} as ${role}`);
}

const employeeApply = { name: "Abu" };

employeeDetailsCall.call(employeeApply, "Delhi", "Developer");

// ======================================================
// apply(): Pass arguments as an array.

function employeeDetailsApply(city, role) {
  console.log(`${this.name} works in ${city} as ${role}`);
}

const employeeBind = { name: "Abu" };

employeeDetailsApply.apply(employeeBind, ["Delhi", "Developer"]);

// ======================================================
// bind(): Create a function with fixed this.

function employeeDetailsBind() {
  console.log(`Employee name: ${this.name}`);
}

const employeeBindObject = { name: "Abu" };

const showDetails = employeeDetailsBind.bind(employeeBindObject);

showDetails();
// ======================================================
// Shallow Copy: Copy an object using the spread operator.

const employeeShallow = {
  name: "Abu",
  role: "Developer",
  address: {
    city: "Delhi",
  },
};

const employeeShallowCopy = { ...employeeShallow };

employeeShallowCopy.name = "Ali";
employeeShallowCopy.address.city = "Mumbai";

console.log(employeeShallow.name); // Abu
console.log(employeeShallow.address.city); // Mumbai
// ======================================================
// Deep Copy: Copy an object using structuredClone().

const employeeDeep = {
  name: "Abu",
  role: "Developer",
  address: {
    city: "Delhi",
  },
};

const employeeDeepCopy = structuredClone(employeeDeep);

employeeDeepCopy.name = "Ali";
employeeDeepCopy.address.city = "Mumbai";

console.log(employeeDeep.name); // Abu
console.log(employeeDeep.address.city); // Delhi
// ======================================================
// Import: Use exported functionality from another file.

import { employeeModuleName, employeeModuleDetails } from "./employeeModule.js";

console.log("employeeModuleName: ", employeeModuleName);

employeeModuleDetails();
// ======================================================
// RegEx: Check whether an email address is valid.

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userEmail = "abu@example.com";

console.log("emailValidation: ", emailRegex.test(userEmail)); // true

const textRegex = "JavaScript is awesome";

console.log("regexTest: ", /JavaScript/.test(textRegex)); // true

console.log("regexMatch: ", textRegex.match(/awesome/)); // ["awesome"]

console.log("regexReplace: ", textRegex.replace(/awesome/, "powerful"));
// JavaScript is powerful
// ======================================================
// Iterator: Access array values one by one.
console.log("========================================");
const employeeIteratorData = ["Abu", "Ali", "Ahmed"];

const employeeIterator = employeeIteratorData[Symbol.iterator]();

console.log("iteratorFirst: ", employeeIterator.next());
console.log("iteratorSecond: ", employeeIterator.next());
console.log("iteratorThird: ", employeeIterator.next());
console.log("iteratorFinished: ", employeeIterator.next());
// ======================================================
// Generator: Return values one by one using yield.

function* employeeGenerator() {
  yield "Abu";
  yield "Ali";
  yield "Ahmed";
}

const employeeGeneratorData = employeeGenerator();

console.log("generatorFirst: ", employeeGeneratorData.next());
console.log("generatorSecond: ", employeeGeneratorData.next());
console.log("generatorThird: ", employeeGeneratorData.next());
console.log("generatorFinished: ", employeeGeneratorData.next());
console.log("========================================");
// ======================================================
// Debouncing: Execute search after the user stops typing.

const searchInputDebounce = document.querySelector("#searchInput");

let debounceTimer = null;

searchInputDebounce.addEventListener("input", function () {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    console.log("searchValue: ", this.value);
  }, 500);
});
// ======================================================
// Throttling: Execute function at most once every 1000ms.

let throttleAllowed = true;

window.addEventListener("scroll", function () {
  if (!throttleAllowed) return;

  console.log("scrollPosition: ", window.scrollY);

  throttleAllowed = false;

  setTimeout(() => {
    throttleAllowed = true;
  }, 1000);
});
// ======================================================
// Error Handling: Catch and handle unexpected errors.

try {
  const employeeErrorData = JSON.parse('{"name": "Abu"}');

  console.log("employeeName: ", employeeErrorData.name);
} catch (error) {
  console.log("errorMessage: ", error.message);
}
// ======================================================
// throw: Generate a custom error.

function validateEmployeeAge(employeeAge) {
  if (employeeAge < 18) {
    throw new Error("Employee must be at least 18 years old");
  }

  return "Employee age is valid";
}

try {
  console.log("validationResult: ", validateEmployeeAge(16));
} catch (error) {
  console.log("validationError: ", error.message);
}
// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

// ======================================================

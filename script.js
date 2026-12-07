console.log("Hello, World!");
function showMessage() {
    document.getElementById("message").textContent =
        "Welcome to Employee Portal!";
}

let name = "John Doe";
name = "Jane Smith";
console.log("Employee Name: " + name);

const employeeCount = 10;
console.log(employeeCount);

var department = "Human Resources";
department = "Finance";
console.log("Department: " + department);

const employeeDetails = true;

if (employeeDetails) {
    console.log("Employee details are available.");
}

let employeeEmail;
console.log(employeeEmail);

const employee = {
    id: 101,
    name: "Krishna",
    department: "Development",
    salary: 25000
};

console.log(employee.name);
console.log(employee.salary);

const empage = 20;
if(empage >= 18){
    console.log("it is a eligible for voting");
} else {
    console.log("it is not a eligible for voting");
}

department = "Development";

switch (department) {
    case "Development":
        console.log("Software Development Team");
        break;

    case "Testing":
        console.log("Quality Assurance Team");
        break;

    case "HR":
        console.log("Human Resources Team");
        break;

    default:
        console.log("Unknown Department");
}

const age = 20;

const result = age >= 18 ? "Eligible" : "Not Eligible";

console.log(result);

for(let i = 1; i <= 5; i++){
    console.log(i)
}

const emp = ["krishna", "Rahul", "Amit"];
for(const emps of emp){
    console.log(emps)
}

console.warn("Check employee information");

console.error("Unable to load employees");

console.table([
    { id: 101, name: "Krishna" },
    { id: 102, name: "Rahul" }
]);

const price = 100;
const quantity = 5;

const total = price * quantity;

console.log(total);

const basicSalary = "25000";
const bonus = "5000";

function calculateSalary(basic, bonus) {
    const total = basic + bonus;
    return total;
}

const finalSalary = calculateSalary(basicSalary, bonus);

console.log("Final Salary:", finalSalary);

function calculateSalary(basic, bonus) {
    console.log("Basic:", basic, typeof basic);
    console.log("Bonus:", bonus, typeof bonus);

    const total = basic + bonus;

    console.log("Total:", total);

    return total;
}
const APP_VERSION = "3.0-M3-fixed";
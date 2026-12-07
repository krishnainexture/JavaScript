console.log("Hello, World!");

const employee = {
    id: 101,
    name: "Krishna",
    age: 22,
    department: "Development",
    salary: 30000
};

console.log(employee.name);
console.log(employee.salary);

// Array of objects
const employees = [
    {
        id: 101,
        name: "Krishna",
        age: 22,
        department: "Development",
        salary: 30000
    },
    {
        id: 102,
        name: "Priya",
        age: 25,
        department: "Marketing",
        salary: 28000
    }
];

console.log(employees[0]);
console.log(employees[1].salary);

const names = employees.map(employee => employee.name);
console.log(names);
const salary = employees.map(employee => employee.salary * 2.8);
console.log(salary);

// Destructuring

const emp = {
    id: 101,
    name: "jay",
    sal: 25000
};

const { name, sal } = emp

console.log(name)
console.log(sal)

const oldEmployees = ["Krishna", "Rahul"];

const newEmployees = [...oldEmployees, "Amit", "Priya"];

console.log(newEmployees);



const empl = {
    name: "Krishna"
};

console.log(empl.address?.city); // Optional chaining operator

const employe = {
    name: "Krishna",
    department: null
};

const department = employe.department ?? "Not Assigned";

console.log(department);

const employ = {
    id: 101,
    name: "Krishna",
    department: "Development"
};

const jsonData = JSON.stringify(employ);

console.log(jsonData);
console.log(typeof jsonData);

// 1. Filter
const developers = employees.filter(employee =>
    employee.department === "Development"
);

// 2. Sort
const sortedEmployees = [...employees].sort((a, b) =>
    b.salary - a.salary
);

// 3. Transform
const employeeDetails = employees.map(employee => ({
    name: employee.name,
    salary: employee.salary
}));

console.log("Developers:", developers);
console.log("Sorted:", sortedEmployees);
console.log("Employee Details:", employeeDetails);


// practicle

const apiResponse = `{
    "items": [
        {"id": 101, "name": "Krishna", "salary": 30000},
        {"id": 102, "name": "Rahul", "salary": 25000},
        {"id": 103, "name": "Amit", "salary": 35000}
    ],
    "totalCount": 100,
    "page": 1,
    "pageSize": 3
}`;

const response = JSON.parse(apiResponse);

console.log("Total Employees:", response.totalCount);
console.log("Current Page:", response.page);
console.log("Page Size:", response.pageSize);

response.items.forEach(employee => {
    console.log(employee.id, employee.name, employee.salary);
});
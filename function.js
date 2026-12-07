console.log("Function CSS loaded successfully.");

const calculateSalary = function () {
    const basicSalary = 25000;
    const bonus = 5000;

    console.log("Total Salary:", basicSalary + bonus);
};

calculateSalary();

// Closures
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Bonus count:", count);
    };
}

const bonusCounter = createCounter();

bonusCounter();
bonusCounter();
bonusCounter();

// This Keyword

const employe = {
    name: "krishna",
    salary: 3000,

    displayInfo: function () {
        console.log("Employee Name:", this.name);
        console.log("Employee Salary:", this.salary);
    }
};
employe.displayInfo();

function processEmployee(name, callback) {
    console.log("Processing employee:", name);

    callback();
}

function sendNotification() {
    console.log("Employee registered successfully!");
}

processEmployee("Krishna", sendNotification);
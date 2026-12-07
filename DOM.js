const employee = document.querySelectorAll(".employee-name");
console.log(employee[0].textContent);
console.log(employee[1].textContent);


const departments = document.querySelectorAll(".department");

departments.forEach(department => {
    console.log(department.textContent);
});


const buttons = document.querySelectorAll(".delete-btn");

buttons.forEach(button => {
    const card = button.closest(".employee-card");
    console.log(card);
});

const heading = document.createElement("h2");

heading.textContent = "Employee List";

console.log(heading);

const message = document.querySelector("#message");

message.textContent = "<h2>Employee Added</h2>";


const input = document.querySelector("#employee-name");
const button = document.querySelector("#show-button");
const result = document.querySelector("#result");

button.addEventListener("click", () => {
    result.textContent = input.value;
});


const checkbox = document.querySelector("#active");

console.log(checkbox.checked);

const department = document.querySelector("#department");

console.log(department.value);
const employee = document.querySelectorAll(".employee-name");
console.log(employee[0].textContent);
console.log(employee[1].textContent);


const departments = document.querySelectorAll(".department");

departments.forEach(department => {
    console.log(department.textContent);
});


const button = document.querySelector(".delete-btn");

const card = button.closest(".employee-card");

console.log(card);

const heading = document.createElement("h2");

heading.textContent = "Employee List";

console.log(heading);

const message = document.querySelector("#message");

message.textContent = "<h2>Employee Added</h2>";
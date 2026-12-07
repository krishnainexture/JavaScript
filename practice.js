const buttons = document.querySelector("#toggle-button");

const details = document.querySelector("#employee-details");

buttons.addEventListener("click", () => {
    details.classList.toggle("hidden");

    if (details.classList.contains("hidden")) {
        buttons.textContent = "Show Details";
    } else {
        buttons.textContent = "Hide Details";
    }
});

const jsonData = `[
    {"id":101,"name":"Krishna","department":"Development"},
    {"id":102,"name":"Rahul","department":"Testing"},
    {"id":103,"name":"Amit","department":"HR"}
]`;

const employees = JSON.parse(jsonData);

const template = document.querySelector("#employee-template");

const table = document.querySelector("#employee-table");

employees.forEach(employee => {

    const clone = template.content.cloneNode(true);

    clone.querySelector(".employee-id").textContent = employee.id;

    clone.querySelector(".employee-name").textContent = employee.name;

    clone.querySelector(".employee-department").textContent = employee.department;

    table.append(clone);

});


const button = document.querySelector(".view-employee");

button.addEventListener("click", () => {

    const employeeId = button.dataset.employeeId;
    const employeeName = button.dataset.employeeName;
    const department = button.dataset.department;

    console.log("ID:", employeeId);
    console.log("Name:", employeeName);
    console.log("Department:", department);

});


const image = document.querySelector("#employee-image");

const status = document.querySelector("#employee-status");

const buttonss = document.querySelector("#update-button");

buttonss.addEventListener("click", () => {

    image.setAttribute("src", "employee-new.jpg");

    image.setAttribute("alt", "Updated employee profile");

    status.textContent = "Active";

    status.classList.remove("inactive");

    status.classList.add("active");

    buttonss.textContent = "Employee Activated";

});
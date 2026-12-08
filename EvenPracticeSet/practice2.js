const employeeList = document.querySelector("#employeeList");
const addButton = document.querySelector("#addEmployee");

// Event Delegation for Delete buttons
employeeList.addEventListener("click", function (event) {
    if (event.target.matches(".delete-btn")) {
        event.target.parentElement.remove();
    }
});

// Add new employee
addButton.addEventListener("click", function () {
    const li = document.createElement("li");
    li.textContent = "New Employee ";

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.classList.add("delete-btn");

    li.appendChild(button);
    employeeList.appendChild(li);
});

// Search functionality targeting the second list
const searchInput = document.querySelector("#searchInput");
const searchList = document.querySelector("#searchList");

searchInput.addEventListener("input", function (event) {
    const searchValue = event.target.value.toLowerCase();
    const employees = searchList.querySelectorAll("li");

    employees.forEach(function (employee) {
        const employeeName = employee.firstChild.textContent.trim().toLowerCase();

        if (employeeName.includes(searchValue)) {
            employee.style.display = "list-item";
        } else {
            employee.style.display = "none";
        }
    });
});

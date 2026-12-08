
const button = document.getElementById('myButton');
button.addEventListener('click', function() {
    alert('Button was clicked!');
});

const button2 = document.querySelector("#saveButton");

button2.addEventListener("click", function () {
    console.log("Employee saved successfully!");
});

const button3 = document.querySelector("#deleteButton");
button3.addEventListener("click", function(){
    console.log("Employee deleted successfully!");
});


const input = document.querySelector("#employeeName");
const preview = document.querySelector("#preview");

input.addEventListener("input", function () {
    preview.textContent = input.value;
});


const department = document.querySelector("#department");

department.addEventListener("change", function () {
    console.log("Selected Department:", department.value);
});


const form = document.querySelector("#employeeForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("Employee registration submitted");
});

const search = document.querySelector("#search");

search.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);

    if (event.key === "Enter") {
        console.log("Searching employee...");
    }
});


const parent = document.querySelector("#parent");
const child = document.querySelector("#child");
const button4 = document.querySelector("#button");

parent.addEventListener("click", function () {
    console.log("Parent clicked");
});

child.addEventListener("click", function () {
    console.log("Child clicked");
});

button.addEventListener("click", function () {
    console.log("Button clicked");
});

const employeeList = document.querySelector("#employeeList");

employeeList.addEventListener("click", function (event) {

    if (event.target.matches(".delete")) {

        const employee = event.target.closest("li");

        employee.remove();

        console.log("Employee deleted");
    }

}); 

// Component 1: Employee Registration

const employee = {
    id: 101,
    name: "Krishna",
    department: "Development"
};

const employeeEvent = new CustomEvent("employeeAdded", {
    detail: employee
});

document.dispatchEvent(employeeEvent);

document.addEventListener("employeeAdded", function (event) {

    console.log("New Employee Added");

    console.log(event.detail);

    console.log(event.detail.name);

});


const saveButton = document.querySelector("#saveButton");
const removeButton = document.querySelector("#removeButton");

function saveEmployee() {
    console.log("Employee saved");
}

saveButton.addEventListener("click", saveEmployee);

removeButton.addEventListener("click", function () {
    saveButton.removeEventListener("click", saveEmployee);

    console.log("Click listener removed");
});

function createSearchComponent() {

    const input = document.createElement("input");

    input.placeholder = "Search employees";

    function handleSearch(event) {
        console.log("Searching:", event.target.value);
    }

    input.addEventListener("input", handleSearch);

    document.querySelector("#searchContainer").append(input);

    return function destroySearchComponent() {
        input.removeEventListener("input", handleSearch);
        input.remove();
    };
}

const destroySearch = createSearchComponent();

document.querySelector("#closeSearch").addEventListener("click", function () {
    destroySearch();
});
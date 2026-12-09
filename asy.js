const loading = document.querySelector("#loading");
const employeeDetails = document.querySelector("#employeeDetails");
const loadButton = document.querySelector("#loadEmployee");

// Create a Promise
function getEmployee() {

    return new Promise(function (resolve) {

        // Simulate an API delay of 3 seconds
        setTimeout(function () {

            resolve({
                name: "Krishna",
                department: "Development",
                salary: 25000
            });

        }, 3000);

    });
}

// Async function
async function displayEmployee() {

    // Show loading message
    loading.style.display = "block";

    // Clear previous employee details
    employeeDetails.textContent = "";

    try {

        // Wait for Promise to complete
        const employee = await getEmployee();

        // Display employee details
        employeeDetails.textContent =
            "Name: " + employee.name +
            " | Department: " + employee.department +
            " | Salary: " + employee.salary;

    } catch (error) {

        employeeDetails.textContent = "Unable to load employee details";

    } finally {

        // Hide loading message
        loading.style.display = "none";

    }
}

// Button click event
loadButton.addEventListener("click", displayEmployee);
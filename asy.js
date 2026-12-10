function getEmployee() {

    return new Promise(function (resolve) {

        setTimeout(function () {
            resolve("Krishna");
        }, 2000);

    });

}

// Async function
async function displayEmployee() {

    try {

        // Wait for Promise result
        const employee = await getEmployee();

        console.log("Employee:", employee);

    } catch (error) {

        console.log("Error:", error);

    } finally {

        console.log("Request completed");

    }
}







// /////// Async function with API request ///////
const loadButton = document.querySelector("#loadEmployee");
const message = document.querySelector("#message");

// Async function
async function loadEmployee() {

    message.textContent = "Loading employee details...";

    try {

        // Send API request
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/invalid-url"
        );

        // Check API response status
        if (!response.ok) {

            throw new Error("Employee details not found");

        }

        // Convert response into JSON
        const employee = await response.json();

        // Display employee information
        message.textContent = "Employee: " + employee.name;

    } catch (error) {

        // Display friendly error message
        message.textContent =
            "Sorry! Unable to load employee details. Please try again.";

        console.log("Error:", error.message);

    } finally {

        console.log("API request completed");

    }

}

// Button click event
loadButton.addEventListener("click", loadEmployee);
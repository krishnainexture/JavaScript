const sendButton = document.querySelector("#sendNotification");
const notificationMessage = document.querySelector("#notificationMessage");

// CONCEPT: addEventListener() - Component 1
sendButton.addEventListener("click", function () {

    // CONCEPT: CustomEvent
    // Create a custom event and attach employee data.
    const employeeEvent = new CustomEvent("employeeNotification", {
        detail: {
            name: "Krishna",
            message: "Your attendance has been approved."
        }
    });

    // CONCEPT: dispatchEvent()
    // Send the custom event.
    document.dispatchEvent(employeeEvent);
});

// CONCEPT: Custom Event Listener - Component 2
document.addEventListener("employeeNotification", function (event) {

    // CONCEPT: event.detail
    // Access the data sent with the custom event.
    const employee = event.detail;

    // Display notification.
    notificationMessage.textContent =
        employee.name + ": " + employee.message;
});
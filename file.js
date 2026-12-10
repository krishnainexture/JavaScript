const resumeInput = document.querySelector("#resume");
const uploadButton = document.querySelector("#uploadButton");

uploadButton.addEventListener("click", async function () {

    // Get selected file
    const file = resumeInput.files[0];

    if (!file) {
        alert("Please select a file");
        return;
    }

    // Create FormData
    const formData = new FormData();

    // Add file to FormData
    formData.append("resume", file);

    try {

        // Upload file to backend
        const response = await fetch(
            "https://example.com/api/employees/upload",
            {
                method: "POST",
                body: formData
            }
        );

        if (!response.ok) {
            throw new Error("File upload failed");
        }

        console.log("Resume uploaded successfully");

    } catch (error) {

        console.log(error.message);

    }

});
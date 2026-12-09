console.warn("Jai Shree Ram");

const employeePromise = new Promise(function (resolve, reject) {

    const employeeFound = true;

    if (employeeFound) {
        resolve("Employee found successfully");
    } else {
        reject("Employee not found");
    }

});
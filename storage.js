console.log('Storage module loaded.');


// Save data
localStorage.setItem("theme", "dark");

// Retrieve data
let theme = localStorage.getItem("theme");

console.log(theme); // dark

// Remove one item
localStorage.removeItem("theme");

// Remove all items for this website
localStorage.clear();

const employee = {
    name: "Krishna",
    department: "Development"
};

// Save object
localStorage.setItem("employee", JSON.stringify(employee));

// Retrieve object
const data = JSON.parse(localStorage.getItem("employee"));

console.log(data.name); // Krishna


// Session Storage
sessionStorage.setItem("username", "Krishna");

const name = sessionStorage.getItem("username");

sessionStorage.removeItem("username");
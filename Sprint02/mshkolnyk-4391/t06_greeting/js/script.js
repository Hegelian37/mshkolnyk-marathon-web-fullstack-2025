function formatName(name) {
    while (name.length > 0 && name.substring(0, 1) === ' ') {
        name = name.substring(1);
    }
    while (name.length > 0 && name.substring(name.length - 1) === ' ') {
        name = name.substring(0, name.length - 1);
    }
    
    if (!name || /\d/.test(name) || !/^[a-zA-Z]+$/.test(name)) {
        return null; // invalid input
    }
    return String(name.substring(0, 1)).toUpperCase() + String(name.substring(1)).toLowerCase();
}

let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
firstName = formatName(firstName);
lastName = formatName(lastName);

if (!firstName || !lastName) {
    console.log("Wrong input!");
    alert("Wrong input!");
}
else {
    let fullName = String(firstName) + " " + String(lastName);
    console.log("Hello, " + fullName + "!");
    alert("Hello, " + fullName + "!");
}

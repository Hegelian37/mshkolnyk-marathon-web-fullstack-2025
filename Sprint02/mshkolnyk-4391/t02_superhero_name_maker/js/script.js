let animal = prompt("What animal is the superhero most similar to?");
if (!/^[A-Za-z]{1,20}$/.test(animal)) {
    alert("Invalid input! Animal name must be a single word with only letters (max 20 characters).");
    return;
}

let gender = prompt("Is the superhero male or female? Leave blank if unknown or other.").toLowerCase();
if (!/^(male|female|)$/i.test(gender)) {
    alert("Invalid input! Gender must be 'male', 'female', or left blank.");
    return;
}

let age = prompt("How old is the superhero?");
if (!/^(?:[1-9]\d{0,4})$/.test(age)) {
    alert("Invalid input: Age must be a number (max 5 digits) and cannot start with a zero.");
    return;
}
age = Number(age);

let description;
switch (gender) {
    case "male":
        description = age < 18 ? "boy" : "man";
        break;
    case "female":
        description = age < 18 ? "girl" : "woman";
        break;
    default:
        description = age < 18 ? "kid" : "hero";
}

alert(`The superhero name is: ${animal}-${description}!`);

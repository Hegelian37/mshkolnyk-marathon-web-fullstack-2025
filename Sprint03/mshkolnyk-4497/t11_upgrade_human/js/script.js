let globalSwitch = 0; // global switch variable to differ superman from human

function showMessage(text, duration = 3000) { // custom function for message outputting
    if (globalSwitch === 0) {
        const message1Element = document.getElementById("message1");
        message1Element.innerText = text;
        setTimeout(() => {
            message1Element.innerText = "";
        }, duration);
    }
    if (globalSwitch === 1) {
        const message2Element = document.getElementById("message2");
        message2Element.innerText = text;
        setTimeout(() => {
            message2Element.innerText = "";
        }, duration);
    }
}

class Human {
    constructor(firstName, lastName, gender, age, calories) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.gender = gender;
        this.age = age;
        this.calories = calories;
        
        this.startCalorieBurn();
        this.updateUI();
    }

    startCalorieBurn() {
        if (globalSwitch === 0) {
            setTimeout(() => {
                this.calories -= 200;
                this.updateUI();
                showMessage("I'm getting hungry!");
            }, 5000);
            this.calorieInterval = setInterval(() => {
                this.calories -= 200;
                this.updateUI();
                if (this.calories < 500) {
                    showMessage("I'm getting hungry!");
                }
            }, 60000);
        }
    }

    sleepFor() {
        let seconds = prompt("How many seconds do you want to sleep?");
        showMessage(`I'm sleeping for ${seconds} seconds...`);
        setTimeout(() => {
            if (globalSwitch === 0) { showMessage("I'm awake now!"); }
        }, seconds * 1000);
    }

    feed() {
        if (this.calories > 500) {
            showMessage("I'm not hungry!");
        }
        else {
            showMessage("Nom nom nom...");
            setTimeout(() => {
                this.calories += 200;
                this.updateUI();
                if (this.calories < 500) {
                    if (globalSwitch === 0) { showMessage("I'm still hungry..."); }
                }
            }, 10000);
        }
    }

    updateUI() {
        if (globalSwitch === 0) {
            document.getElementById("first-name").innerText = this.firstName;
            document.getElementById("last-name").innerText = this.lastName;
            document.getElementById("gender").innerText = this.gender;
            document.getElementById("age").innerText = this.age;
            document.getElementById("calories").innerText = this.calories;
        }
    }
}

class Superhero extends Human {
    constructor(firstName, lastName) {
        super(firstName, lastName, "Unknown", "Unknown", 1000);
        this.superpower = "Super Strength";
        this.updateSuperheroUI();
    }

    fly() {
        showMessage("I'm flying!");
        document.getElementById("superhero-image").classList.add("animate-move");
        setTimeout(() => {
            document.getElementById("superhero-image").classList.remove("animate-move");
        }, 5000);
    }

   fightWithEvil() {
        showMessage("Khhhh-chh... Bang-g-g-g... Evil is defeated!");
        document.getElementById("superhero-image").classList.add("animate-move");
        setTimeout(() => {
            document.getElementById("superhero-image").classList.remove("animate-move");
        }, 5000);
    } 

    updateSuperheroUI() {
        if (globalSwitch === 1) {
            document.getElementById("sh-first-name").innerText = this.firstName;
            document.getElementById("sh-last-name").innerText = this.lastName;
            document.getElementById("superpower").innerText = this.superpower;
        }
    }
}

function transformToSuperhero() {
    if (human.calories > 500) {
        globalSwitch = 1;
        if (human.calorieInterval) {
            clearInterval(human.calorieInterval);
            human.calorieInterval = null;
        }
        document.getElementById("human-section").style.display = "none";
        document.getElementById("superhero-section").style.display = "block";
        superhero = new Superhero(human.firstName, human.lastName);
    }
    else {
        showMessage("Not enough calories to transform!");
    }
}

let human = new Human("Me", "Literally", "Male", 21, 450);
let superhero;

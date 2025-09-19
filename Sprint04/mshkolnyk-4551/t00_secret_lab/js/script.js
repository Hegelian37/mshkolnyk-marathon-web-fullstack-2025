let counter = 0;
const hero = document.getElementById("hero");
const background = document.getElementById("lab");

function transformation() {
    if (counter === 0) { 
        hero.style.fontSize = "130px";
        hero.innerText = "Hulk";
        background.style.backgroundColor = "#70964b";
        counter = 1;
    }
    else {
        hero.style.fontSize = "60px";
        hero.innerText = "Bruce Banner";
        background.style.backgroundColor = "#ffb300";
        counter = 0;
    }

}

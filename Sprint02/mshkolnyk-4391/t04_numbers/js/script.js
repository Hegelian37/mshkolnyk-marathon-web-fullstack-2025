function checkDivision(beginRange = 1, endRange = 100) {
    for (let num = beginRange; num <= endRange; num++) {
        let description = "";

        if (num % 2 === 0) {
            description += "is even, ";
        }
        if (num % 3 === 0) {
            description += "is a multiple of 3, ";
        }
        if (num % 10 === 0) {
            description += "is a multiple of 10, ";
        }
        
        description = description ? description.slice(0, -2) : "-";
        
        console.log(`${num} ${description}`);
    }
}

let start = prompt("Enter the beginning of the range: ");
let end = prompt("Enter the end of the range: ");

start = start ? +start : 1;
end = end ? +end : 100;

checkDivision(start, end);
